const startRecordBtn = document.getElementById('startRecord');
const stopRecordBtn = document.getElementById('stopRecord');
const clearRecordBtn = document.getElementById('clearRecord');
const generateTestsBtn = document.getElementById('generateTests');
const downloadCSVBtn = document.getElementById('downloadCSV');
const elementsList = document.getElementById('elementsList');
const testCasesPreview = document.getElementById('testCasesPreview');

// AI UI container (will be injected)
let aiContainer = null;

let isRecording = false;
let recordedElements = [];
let generatedTestCases = [];

// Start recording mode
startRecordBtn.addEventListener('click', () => {
  isRecording = true;
  recordedElements = [];
  startRecordBtn.disabled = true;
  stopRecordBtn.disabled = false;
  clearRecordBtn.disabled = true;
  elementsList.innerHTML = '<p style="color: #0f0;">🔴 Recording... Click elements on the page.</p>';
  
  const script = `
    (function(){
      // Use a dedicated namespace to avoid collisions
      window.__qa_recording_active = true;
      window.__qa_recordedElements = window.__qa_recordedElements || [];

      function genCss(el){
        if(!el) return '';
        var path = [];
        while(el && el.nodeType===1){
          var selector = el.nodeName.toLowerCase();
          if(el.id){ selector += '#'+el.id; path.unshift(selector); break; }
          var sib = el, nth = 1;
          while(sib = sib.previousElementSibling){ if(sib.nodeName.toLowerCase()===el.nodeName.toLowerCase()) nth++; }
          if(nth>1) selector += ':nth-of-type('+nth+')';
          path.unshift(selector);
          el = el.parentElement;
        }
        return path.join(' > ');
      }

      function genXpath(el){
        if(!el) return '';
        if(el.id) return 'id("'+el.id+'")';
        var parts = [];
        while(el && el.nodeType===1){
          var index = 1, sib = el.previousSibling;
          while(sib){ if(sib.nodeType===1 && sib.nodeName===el.nodeName) index++; sib = sib.previousSibling; }
          var tag = el.nodeName.toLowerCase() + (index>1?('['+index+']'):'');
          parts.unshift(tag);
          el = el.parentNode;
        }
        return '/'+parts.join('/');
      }

      function recordTarget(t, eventType){
        try{
          if(!t || t.tagName === 'SCRIPT') return;
          var entry = {
            id: t.id || '',
            name: t.name || '',
            tag: t.tagName.toLowerCase(),
            type: t.type || (t.tagName.toLowerCase()),
            text: (t.textContent||'').trim().slice(0,200),
            value: (t.value!==undefined?String(t.value):''),
            placeholder: t.placeholder || '',
            class: t.className || '',
            css: genCss(t),
            xpath: genXpath(t),
            event: eventType || 'click',
            time: Date.now()
          };
          window.__qa_recordedElements.push(entry);
        }catch(e){ }
      }

      // Capture pointerdown and click, plus input/change events
      window.__qa_pointer_handler = function(e){ if(window.__qa_recording_active) recordTarget(e.target, 'pointerdown'); };
      window.__qa_click_handler = function(e){ if(window.__qa_recording_active) recordTarget(e.target, 'click'); };
      window.__qa_change_handler = function(e){ if(window.__qa_recording_active) recordTarget(e.target, 'change'); };

      document.addEventListener('pointerdown', window.__qa_pointer_handler, {capture:true, passive:true});
      document.addEventListener('click', window.__qa_click_handler, {capture:true, passive:true});
      document.addEventListener('change', window.__qa_change_handler, {capture:true, passive:true});
    })();
  `;
  
  // Inject into the page context. Provide a callback to detect errors.
  chrome.devtools.inspectedWindow.eval(script, (result, exceptionInfo) => {
    if (exceptionInfo && exceptionInfo.isException) {
      elementsList.innerHTML = `<p style="color:#f66;">Failed to start recording: ${exceptionInfo.value || exceptionInfo.description}</p>`;
      console.error('Recording injection error:', exceptionInfo);
      // revert UI
      isRecording = false;
      startRecordBtn.disabled = false;
      stopRecordBtn.disabled = true;
      clearRecordBtn.disabled = false;
    } else {
      // success
      elementsList.innerHTML = '<p style="color: #0f0;">🔴 Recording active — click elements in the page now.</p>';
    }
  });
});

// Inject AI settings UI into the panel header
function injectAIUI() {
  try {
    aiContainer = document.createElement('div');
    aiContainer.style.margin = '8px 0';
    aiContainer.innerHTML = `
        <div style="display:flex;gap:8px;align-items:center;">
          <input id="aiApiKey" placeholder="AI API Key (paste here)" style="flex:1;padding:6px;font-size:12px;"/>
          <select id="aiProvider" style="width:140px;padding:6px;font-size:12px;">
            <option value="openai">OpenAI</option>
          </select>
          <select id="aiTemplate" style="width:220px;padding:6px;font-size:12px;">
            <option value="selenium">Selenium (Java)</option>
            <option value="playwright">Playwright (TypeScript)</option>
            <option value="rest">REST Assured (Java)</option>
          </select>
          <button id="saveAiConfig" class="btn">Save AI</button>
          <button id="aiGenerateBtn" class="btn">Generate with AI</button>
        </div>
        <div style="display:flex;gap:8px;margin-top:6px;">
          <button id="previewPromptBtn" class="btn">Preview Prompt</button>
          <button id="editPromptBtn" class="btn">Edit Prompt</button>
          <button id="copyPromptBtn" class="btn">Copy Prompt</button>
        </div>
        <textarea id="aiPromptPreview" style="width:100%;height:140px;margin-top:8px;padding:8px;font-size:12px;display:none;background:#0b0b0b;color:#ddd;border-radius:4px;border:1px solid #222;"></textarea>
        <div id="aiResult" style="margin-top:8px;color:#ddd;font-size:12px;max-height:220px;overflow:auto;background:#0f0f0f;padding:8px;border-radius:4px;display:none"></div>
    `;

    const parent = document.querySelector('#controls') || document.body;
    parent.insertBefore(aiContainer, parent.firstChild);

    document.getElementById('saveAiConfig').addEventListener('click', saveAiConfig);
    document.getElementById('aiGenerateBtn').addEventListener('click', generateWithAI);

    document.getElementById('previewPromptBtn').addEventListener('click', onPreviewPrompt);
    document.getElementById('editPromptBtn').addEventListener('click', onEditPrompt);
    document.getElementById('copyPromptBtn').addEventListener('click', onCopyPrompt);

    // Load stored config
    chrome.storage.local.get(['aiConfig'], (res) => {
      const cfg = res.aiConfig || {};
      if (cfg.apiKey) document.getElementById('aiApiKey').value = cfg.apiKey;
      if (cfg.provider) document.getElementById('aiProvider').value = cfg.provider;
    });
  } catch (e) {
    console.error('Failed to inject AI UI', e);
  }
}

function saveAiConfig() {
  const apiKey = document.getElementById('aiApiKey').value.trim();
  const provider = document.getElementById('aiProvider').value;
  const cfg = { apiKey, provider };
  chrome.storage.local.set({ aiConfig: cfg }, () => {
    alert('AI configuration saved locally.');
  });
}

// Build a prompt from recorded elements and generation options
function buildPrompt() {
  const positiveCases = document.getElementById('positiveCases').checked;
  const negativeCases = document.getElementById('negativeCases').checked;
  const edgeCases = document.getElementById('edgeCases').checked;
  const boundaryTests = document.getElementById('boundaryTests').checked;

  const summary = recordedElements.map((el, idx) => `${idx+1}. tag=${el.tag}, id=${el.id||''}, name=${el.name||''}, text=${(el.text||'').slice(0,40)}`).join('\n');
  // Strongly worded prompt to enforce strict JSON-only output.
  const schemaDescription = `Each test case MUST be a JSON object with keys: \n- id: string unique id\n- scenario: short description string\n- steps: either an array of step strings or a single string describing steps\n- expectedResult: string\n- type: one of POSITIVE, NEGATIVE, EDGE, BOUNDARY or AI\nOptional keys: element, priority`;

  const example = `Example output (exact JSON ONLY):\n[\n  {\n    "id": "TC_1_POSITIVE_001",\n    "scenario": "Verify login button navigates to dashboard",\n    "steps": ["Click on login button", "Wait for navigation"],\n    "expectedResult": "Dashboard is displayed",\n    "type": "POSITIVE",\n    "element": "button#login"\n  }\n]`;

  // Determine selected template
  const templateKey = (document.getElementById('aiTemplate') && document.getElementById('aiTemplate').value) || 'selenium';
  const optionsSummary = `positive:${positiveCases}, negative:${negativeCases}, edge:${edgeCases}, boundary:${boundaryTests}`;

  // Get template from QAUtils
  const sample = (window.QAUtils && window.QAUtils.samplePrompts && window.QAUtils.samplePrompts[templateKey]) || null;
  const tpl = sample ? sample.template : `Generate structured test cases. Options: {{options}}. Elements: {{elements}}. ${example}`;

  const prompt = (window.QAUtils && window.QAUtils.buildFromTemplate)
    ? window.QAUtils.buildFromTemplate(tpl, { elements: summary, options: optionsSummary, framework: templateKey })
    : tpl.replace('{{elements}}', summary).replace('{{options}}', optionsSummary);

  return prompt;
}

function onPreviewPrompt() {
  const preview = document.getElementById('aiPromptPreview');
  preview.style.display = 'block';
  preview.value = buildPrompt();
}

function onEditPrompt() {
  const preview = document.getElementById('aiPromptPreview');
  preview.style.display = preview.style.display === 'none' ? 'block' : 'none';
}

function onCopyPrompt() {
  const preview = document.getElementById('aiPromptPreview');
  if (preview.style.display === 'none') { preview.value = buildPrompt(); preview.style.display = 'block'; }
  preview.select();
  document.execCommand('copy');
  alert('Prompt copied to clipboard');
}

// Request AI generation via background proxy
function generateWithAI() {
  if (recordedElements.length === 0) {
    alert('Please record some elements first!');
    return;
  }

  const aiResultDiv = document.getElementById('aiResult');
  aiResultDiv.style.display = 'block';
  aiResultDiv.textContent = 'Requesting AI...';

  const prompt = buildPrompt();

  chrome.runtime.sendMessage({ action: 'ai_generate_tests', prompt }, (response) => {
    if (chrome.runtime.lastError) {
      aiResultDiv.textContent = `Background error: ${chrome.runtime.lastError.message}`;
      console.error('sendMessage error:', chrome.runtime.lastError);
      return;
    }

    if (!response) {
      aiResultDiv.textContent = 'No response from background.';
      console.error('No response received from background (undefined response)');
      return;
    }
    if (response.error) {
      aiResultDiv.textContent = `Error: ${response.error}`;
      return;
    }

    // Display raw AI output and try to parse JSON
    const out = response.data || '';
    aiResultDiv.textContent = out;

    // First try to extract JSON using QAUtils helper
    const extracted = (window.QAUtils && window.QAUtils.extractJSONFromText) ? window.QAUtils.extractJSONFromText(out) : null;
    if (!extracted) {
      aiResultDiv.textContent = 'AI returned non-JSON output. See raw output below:\n' + out;
      return;
    }

    const validation = (window.QAUtils && window.QAUtils.validateAICases) ? window.QAUtils.validateAICases(extracted) : { valid: true };
    if (!validation.valid) {
      aiResultDiv.textContent = `AI returned JSON but failed validation: ${validation.error}\nRaw output:\n${out}`;
      return;
    }

    // Map extracted into generatedTestCases
    generatedTestCases = extracted.map((p, i) => ({
      id: p.id || `AI_TC_${i+1}`,
      scenario: p.scenario || p.title || '',
      action: p.steps ? (Array.isArray(p.steps) ? p.steps.join(' | ') : p.steps) : '',
      expectedResult: p.expectedResult || p.expected || '',
      type: p.type || 'AI',
      element: p.element || '',
      status: 'AI'
    }));

    displayTestCases();
    downloadCSVBtn.disabled = false;
  });
}

// Inject on load
injectAIUI();

// Stop recording
stopRecordBtn.addEventListener('click', () => {
  isRecording = false;
  startRecordBtn.disabled = false;
  stopRecordBtn.disabled = true;
  clearRecordBtn.disabled = false;
  
  // Stop the in-page recorder and return recorded elements as JSON string
  const script = '(function(){ try{ window.__qa_recording_active=false; var arr = window.__qa_recordedElements || []; return JSON.stringify(arr); }catch(e){ return null; } })();';

  chrome.devtools.inspectedWindow.eval(script, (result, exceptionInfo) => {
    if (exceptionInfo && exceptionInfo.isException) {
      elementsList.innerHTML = `<p style="color:#f66;">Failed to retrieve recorded elements: ${exceptionInfo.value || exceptionInfo.description}</p>`;
      console.error('Recording stop error:', exceptionInfo);
      recordedElements = [];
      displayElements();
      return;
    }

    try {
      if (typeof result === 'string') {
        recordedElements = JSON.parse(result || '[]');
      } else if (Array.isArray(result)) {
        recordedElements = result;
      } else {
        recordedElements = [];
      }
    } catch (e) {
      console.error('Failed to parse recorded elements', e, result);
      recordedElements = [];
    }

    // Fallback: try reading the variable directly if we got empty
    if (!recordedElements || recordedElements.length === 0) {
      try {
        chrome.devtools.inspectedWindow.eval('(window.__qa_recordedElements || [])', (res2, ex2) => {
          if (!ex2 && Array.isArray(res2) && res2.length > 0) recordedElements = res2;
          // cleanup event listeners in page
          try{
            const cleanup = `(function(){ try{ document.removeEventListener('pointerdown', window.__qa_pointer_handler, true); document.removeEventListener('click', window.__qa_click_handler, true); document.removeEventListener('change', window.__qa_change_handler, true); delete window.__qa_pointer_handler; delete window.__qa_click_handler; delete window.__qa_change_handler; }catch(e){} })();`;
            chrome.devtools.inspectedWindow.eval(cleanup);
          }catch(e){}
          displayElements();
        });
        return;
      } catch (e) { /* ignore */ }
    }

    // cleanup event listeners in page
    try{
      const cleanup = `(function(){ try{ document.removeEventListener('pointerdown', window.__qa_pointer_handler, true); document.removeEventListener('click', window.__qa_click_handler, true); document.removeEventListener('change', window.__qa_change_handler, true); delete window.__qa_pointer_handler; delete window.__qa_click_handler; delete window.__qa_change_handler; }catch(e){} })();`;
      chrome.devtools.inspectedWindow.eval(cleanup);
    }catch(e){ }

    displayElements();
  });
});

// Clear recorded elements
clearRecordBtn.addEventListener('click', () => {
  recordedElements = [];
  generatedTestCases = [];
  displayElements();
  testCasesPreview.innerHTML = '<p style="color: #999;">Generated test cases will appear here...</p>';
  downloadCSVBtn.disabled = true;
});

// Display recorded elements
function displayElements() {
  if (recordedElements.length === 0) {
    elementsList.innerHTML = '<p style="color: #999;">No elements recorded.</p>';
    return;
  }
  
  let html = '<table><thead><tr><th>Tag</th><th>Type</th><th>ID/Name</th><th>Text</th><th>Action</th></tr></thead><tbody>';
  recordedElements.forEach((el, idx) => {
    html += `
      <tr>
        <td>${el.tag}</td>
        <td>${el.type}</td>
        <td>${el.id || el.name || '-'}</td>
        <td>${el.text.slice(0, 20)}...</td>
        <td><button onclick="removeElement(${idx})" class="btn-small">Remove</button></td>
      </tr>
    `;
  });
  html += '</tbody></table>';
  elementsList.innerHTML = html;
}

window.removeElement = (idx) => {
  recordedElements.splice(idx, 1);
  displayElements();
};

// Generate test cases
generateTestsBtn.addEventListener('click', () => {
  if (recordedElements.length === 0) {
    alert('Please record some elements first!');
    return;
  }
  
  const positiveCases = document.getElementById('positiveCases').checked;
  const negativeCases = document.getElementById('negativeCases').checked;
  const edgeCases = document.getElementById('edgeCases').checked;
  const boundaryTests = document.getElementById('boundaryTests').checked;
  
  generatedTestCases = [];
  
  recordedElements.forEach((el, idx) => {
    // Positive cases
    if (positiveCases) {
      generatedTestCases.push({
        id: `TC_${idx + 1}_POSITIVE_001`,
        scenario: `Verify ${el.tag} element interaction`,
        action: `Click on ${el.tag} with ${el.id || el.name || 'no id'}`,
        expectedResult: 'Element should respond to click',
        type: 'POSITIVE',
        element: el.tag,
        status: 'Ready'
      });
    }
    
    // Negative cases
    if (negativeCases) {
      generatedTestCases.push({
        id: `TC_${idx + 1}_NEGATIVE_001`,
        scenario: `Verify ${el.tag} element with invalid input`,
        action: `Enter invalid data and submit`,
        expectedResult: 'Should show validation error',
        type: 'NEGATIVE',
        element: el.tag,
        status: 'Ready'
      });
    }
    
    // Edge cases
    if (edgeCases) {
      generatedTestCases.push({
        id: `TC_${idx + 1}_EDGE_001`,
        scenario: `Verify ${el.tag} with empty input`,
        action: `Submit form with empty ${el.tag}`,
        expectedResult: 'Should handle empty input gracefully',
        type: 'EDGE_CASE',
        element: el.tag,
        status: 'Ready'
      });
      
      generatedTestCases.push({
        id: `TC_${idx + 1}_EDGE_002`,
        scenario: `Verify ${el.tag} with special characters`,
        action: `Enter special chars: @#$%^&*()`,
        expectedResult: 'Should handle special characters',
        type: 'EDGE_CASE',
        element: el.tag,
        status: 'Ready'
      });
    }
    
    // Boundary tests
    if (boundaryTests && el.type === 'text') {
      generatedTestCases.push({
        id: `TC_${idx + 1}_BOUNDARY_001`,
        scenario: `Verify ${el.tag} with max length`,
        action: `Enter 1000 characters`,
        expectedResult: 'Should enforce max length',
        type: 'BOUNDARY',
        element: el.tag,
        status: 'Ready'
      });
    }
  });
  
  displayTestCases();
  downloadCSVBtn.disabled = false;
});

// Display test cases
function displayTestCases() {
  if (generatedTestCases.length === 0) {
    testCasesPreview.innerHTML = '<p style="color: #999;">No test cases generated.</p>';
    return;
  }
  
  let html = '<table><thead><tr><th>ID</th><th>Scenario</th><th>Type</th><th>Status</th></tr></thead><tbody>';
  generatedTestCases.forEach((tc) => {
    html += `
      <tr>
        <td>${tc.id}</td>
        <td>${tc.scenario}</td>
        <td><span class="badge badge-${tc.type.toLowerCase()}">${tc.type}</span></td>
        <td>${tc.status}</td>
      </tr>
    `;
  });
  html += '</tbody></table>';
  testCasesPreview.innerHTML = html;
}

// Download as CSV
downloadCSVBtn.addEventListener('click', () => {
  if (generatedTestCases.length === 0) {
    alert('No test cases to download!');
    return;
  }
  
  const headers = ['Test Case ID', 'Scenario', 'Action', 'Expected Result', 'Type', 'Element', 'Status', 'Date Generated'];
  const rows = generatedTestCases.map(tc => [
    tc.id,
    tc.scenario,
    tc.action,
    tc.expectedResult,
    tc.type,
    tc.element,
    tc.status,
    new Date().toISOString()
  ]);
  
  const csv = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');
  
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `test-cases-${new Date().getTime()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
});
