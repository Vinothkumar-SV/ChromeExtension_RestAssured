/**
 * Shared utilities for QA Automation Suite
 */

// CSV Export utility
function downloadCSV(data, filename) {
  const csv = convertToCSV(data);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename || 'export.csv');
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function convertToCSV(data) {
  if (Array.isArray(data) && data.length === 0) return '';
  if (Array.isArray(data) && typeof data[0] === 'object') {
    const headers = Object.keys(data[0]);
    const rows = data.map(obj => headers.map(h => `"${obj[h]}"`).join(','));
    return [headers.join(','), ...rows].join('\n');
  }
  return data;
}

// Locator generation helpers
function generateCSSPath(el) {
  if (!(el instanceof Element)) return;
  const path = [];
  while (el.nodeType === Node.ELEMENT_NODE) {
    let selector = el.nodeName.toLowerCase();
    if (el.id) {
      selector += '#' + el.id;
      path.unshift(selector);
      break;
    } else {
      let sib = el, nth = 1;
      while (sib = sib.previousElementSibling) {
        if (sib.nodeName.toLowerCase() === selector) nth++;
      }
      if (nth !== 1) selector += `:nth-of-type(${nth})`;
    }
    path.unshift(selector);
    el = el.parentNode;
  }
  return path.join(' > ');
}

function generateXPath(el) {
  if (el.id) return `id("${el.id}")`;
  const parts = [];
  while (el && el.nodeType === Node.ELEMENT_NODE) {
    let index = 0;
    let sibling = el.previousSibling;
    while (sibling) {
      if (sibling.nodeType === Node.ELEMENT_NODE && sibling.nodeName === el.nodeName) index++;
      sibling = sibling.previousSibling;
    }
    const tagName = el.nodeName.toLowerCase();
    const nth = (index ? `[${index + 1}]` : '');
    parts.unshift(tagName + nth);
    el = el.parentNode;
  }
  return '/' + parts.join('/');
}

// JSON to Java/TypeScript converters
function jsonToJavaObject(jsonStr) {
  try {
    const obj = JSON.parse(jsonStr);
    let java = 'Map<String, Object> data = new HashMap<>();\n';
    for (const [key, value] of Object.entries(obj)) {
      java += `data.put("${key}", ${typeof value === 'string' ? `"${value}"` : value});\n`;
    }
    return java;
  } catch (e) {
    return '// Invalid JSON';
  }
}

function jsonToTypeScript(jsonStr) {
  try {
    const obj = JSON.parse(jsonStr);
    let ts = 'const data: Record<string, any> = {\n';
    for (const [key, value] of Object.entries(obj)) {
      ts += `    ${key}: ${typeof value === 'string' ? `'${value}'` : value},\n`;
    }
    ts += '};\n';
    return ts;
  } catch (e) {
    return '// Invalid JSON';
  }
}

// Test case generator
function generateTestCaseTemplate(element, type = 'positive') {
  const testId = `TC_${Date.now()}`;
  return {
    id: testId,
    element: element.tag,
    type: type,
    scenario: `Test ${element.tag} element with ${type} scenario`,
    action: `Interact with ${element.tag}`,
    expectedResult: 'Element should respond appropriately',
    actualResult: 'Pending',
    status: 'Not Executed',
    timestamp: new Date().toISOString()
  };
}

// Performance measurement
function measurePerformance(fn) {
  const start = performance.now();
  fn();
  const end = performance.now();
  return {
    duration: end - start,
    timestamp: new Date().toISOString()
  };
}

// DOM utilities
function getElementInfo(el) {
  return {
    tag: el.tagName.toLowerCase(),
    id: el.id || null,
    class: el.className || null,
    text: el.textContent?.trim().slice(0, 100) || null,
    visible: el.offsetHeight > 0 && el.offsetWidth > 0,
    position: {
      x: el.getBoundingClientRect().x,
      y: el.getBoundingClientRect().y
    },
    css: generateCSSPath(el),
    xpath: generateXPath(el)
  };
}

// Export functions
window.QAUtils = {
  downloadCSV,
  convertToCSV,
  generateCSSPath,
  generateXPath,
  jsonToJavaObject,
  jsonToTypeScript,
  generateTestCaseTemplate,
  measurePerformance,
  getElementInfo
};

// Attempt to extract a JSON array or object from a larger text blob.
function extractJSONFromText(text) {
  if (!text || typeof text !== 'string') return null;
  // Try quick parse first
  try {
    const t = text.trim();
    if ((t.startsWith('{') && t.endsWith('}')) || (t.startsWith('[') && t.endsWith(']'))) {
      return JSON.parse(t);
    }
  } catch (e) {
    // fall through to extraction logic
  }

  // Find first balanced JSON array or object using simple stack
  const opening = ['{', '['];
  for (const open of opening) {
    const start = text.indexOf(open);
    if (start === -1) continue;
    let stack = [];
    for (let i = start; i < text.length; i++) {
      const ch = text[i];
      if (ch === '{' || ch === '[') stack.push(ch);
      else if (ch === '}' || ch === ']') {
        const last = stack[stack.length - 1];
        if ((last === '{' && ch === '}') || (last === '[' && ch === ']')) stack.pop();
        else break;
      }
      if (stack.length === 0) {
        const candidate = text.slice(start, i + 1);
        try { return JSON.parse(candidate); } catch (e) { break; }
      }
    }
  }
  return null;
}

// Validate AI-produced test case array has the required shape
function validateAICases(arr) {
  if (!Array.isArray(arr)) return { valid: false, error: 'Response is not a JSON array' };
  const required = ['id', 'scenario', 'steps', 'expectedResult', 'type'];
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];
    if (typeof item !== 'object' || item === null) return { valid: false, error: `Item ${i} is not an object` };
    for (const key of required) {
      if (!(key in item)) return { valid: false, error: `Item ${i} missing required key '${key}'` };
    }
  }
  return { valid: true };
}

// Expose new helpers
window.QAUtils.extractJSONFromText = extractJSONFromText;
window.QAUtils.validateAICases = validateAICases;

// Sample prompt templates for common frameworks. Templates may contain placeholders:
//  - {{elements}} : human-readable list of recorded elements
//  - {{options}}  : generation options summary
//  - {{framework}}: target framework name
window.QAUtils.samplePrompts = {
  selenium: {
    name: 'Selenium (Java)',
    description: 'Generate Selenium WebDriver Java test cases using JUnit or TestNG style. Include imports and locator strategies.',
    template: `Generate Selenium (Java) test cases for the recorded elements.\nFramework: Selenium WebDriver + JUnit5.\nTarget: Java.\nUse CSS/XPath locators when necessary.\nOptions: {{options}}\nRecorded elements:\n{{elements}}\nReturn a JSON array ONLY where each object has keys: id, scenario, steps (array), expectedResult, type, framework: 'Selenium-Java', code (a Java method or test snippet as string).`
  },
  playwright: {
    name: 'Playwright (TypeScript)',
    description: 'Generate Playwright TypeScript test cases. Use Locator API and async/await style.',
    template: `Generate Playwright TypeScript test cases for the recorded elements.\nFramework: Playwright Test.\nTarget: TypeScript.\nUse page.locator with CSS/XPath as appropriate.\nOptions: {{options}}\nRecorded elements:\n{{elements}}\nReturn a JSON array ONLY where each object has keys: id, scenario, steps (array), expectedResult, type, framework: 'Playwright-TS', code (a TypeScript test function as string).`
  },
  rest: {
    name: 'REST Assured (Java)',
    description: 'Generate REST Assured Java tests from recorded API-like interactions or swagger-derived endpoints.',
    template: `Generate REST Assured (Java) test cases.\nFramework: REST Assured + JUnit5.\nTarget: Java.\nOptions: {{options}}\nRecorded elements or endpoints:\n{{elements}}\nReturn a JSON array ONLY where each object has keys: id, scenario, steps (array or string), expectedResult, type, framework: 'REST-Assured', code (a Java test method snippet as string).`
  }
};

// Helper to build prompt from template by substituting placeholders
function buildFromTemplate(template, replacements = {}) {
  let out = template;
  for (const k of Object.keys(replacements)) {
    const re = new RegExp(`{{\\s*${k}\\s*}}`, 'g');
    out = out.replace(re, replacements[k]);
  }
  return out;
}

window.QAUtils.buildFromTemplate = buildFromTemplate;
