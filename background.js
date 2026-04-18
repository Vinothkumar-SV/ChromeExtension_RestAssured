// Service Worker for QA Automation Suite

console.log("QA Automation Suite - Background Service Worker loaded");

// Handle extension installation
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('QA Automation Suite installed successfully!');
    chrome.runtime.openOptionsPage?.();
  } else if (details.reason === 'update') {
    console.log('QA Automation Suite updated!');
  }
});

// Handle messages from content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Message received:', request);
  
  if (request.action === 'getDevToolsInfo') {
    sendResponse({
      extension: 'QA Automation Suite',
      version: '1.0.0',
      features: ['Auto Test Gen', 'Code Converter', 'REST Assured']
    });
  }
  
  // AI generation proxy: panel sends prompt/payload and background performs network request
  if (request.action === 'ai_generate_tests') {
    (async () => {
      try {
        const storage = await chrome.storage.local.get(['aiConfig']);
        const aiConfig = storage.aiConfig || {};
        const apiKey = aiConfig.apiKey;
        const provider = aiConfig.provider || 'openai';

        if (!apiKey) {
          sendResponse({ error: 'No API key configured. Set it in the panel AI settings.' });
          return;
        }

        // Build a simple OpenAI-compatible request. This supports standard OpenAI REST API.
        if (provider === 'openai') {
          const endpoint = aiConfig.apiBase || 'https://api.openai.com/v1/chat/completions';
          const model = aiConfig.model || 'gpt-4o-mini';
          const prompt = request.prompt || '';

          const body = {
            model,
            messages: [
              { role: 'system', content: 'You are an AI test-case generator. Produce structured test cases or code as requested.' },
              { role: 'user', content: prompt }
            ],
            temperature: aiConfig.temperature ?? 0.2,
            max_tokens: aiConfig.maxTokens ?? 1500
          };

          const resp = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify(body)
          });

          if (!resp.ok) {
            const text = await resp.text();
            sendResponse({ error: `AI service error: ${resp.status} ${text}` });
            return;
          }

          const data = await resp.json();
          // Try to extract content (supports chat completions)
          const output = (data.choices && data.choices[0] && (data.choices[0].message?.content || data.choices[0].text)) || JSON.stringify(data);
          sendResponse({ success: true, data: output });
          return;
        }

        sendResponse({ error: 'Unsupported AI provider configured.' });
      } catch (err) {
        console.error('AI generation error:', err);
        sendResponse({ error: err.message || String(err) });
      }
    })();

    // Indicate asynchronous response
    return true;
  }
});

// Keep service worker alive
chrome.alarms.create('keepAlive', { periodInMinutes: 1 });
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'keepAlive') {
    console.log('Service worker keeping alive...');
  }
});
