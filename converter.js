const uploadCSVBtn = document.getElementById('uploadCSV');
const convertCodeBtn = document.getElementById('convertCode');
const copyCodeBtn = document.getElementById('copyCode');
const downloadCodeBtn = document.getElementById('downloadCode');
const addLocatorBtn = document.getElementById('addLocator');
const codeOutput = document.getElementById('codeOutput');
const locatorsList = document.getElementById('locatorsList');

let locators = {};
let generatedCode = '';

// Framework selection
document.querySelectorAll('input[name="framework"]').forEach(radio => {
  radio.addEventListener('change', () => {
    generatedCode = '';
    codeOutput.innerHTML = '<p style="color: #999;">Select framework and click "Generate Code"</p>';
    copyCodeBtn.disabled = true;
    downloadCodeBtn.disabled = true;
  });
});

// Add locator
addLocatorBtn.addEventListener('click', () => {
  const name = document.getElementById('elementName').value.trim();
  const type = document.getElementById('locatorType').value;
  const value = document.getElementById('locatorValue').value.trim();
  
  if (!name || !value) {
    alert('Please fill in all locator fields');
    return;
  }
  
  locators[name] = { type, value };
  
  document.getElementById('elementName').value = '';
  document.getElementById('locatorValue').value = '';
  
  displayLocators();
});

function displayLocators() {
  if (Object.keys(locators).length === 0) {
    locatorsList.innerHTML = '<p style="color: #999;">No locators added.</p>';
    return;
  }
  
  let html = '<table><thead><tr><th>Name</th><th>Type</th><th>Value</th><th>Action</th></tr></thead><tbody>';
  Object.entries(locators).forEach(([name, loc]) => {
    html += `
      <tr>
        <td>${name}</td>
        <td>${loc.type}</td>
        <td>${loc.value}</td>
        <td><button onclick="removeLocator('${name}')" class="btn-small">Remove</button></td>
      </tr>
    `;
  });
  html += '</tbody></table>';
  locatorsList.innerHTML = html;
}

window.removeLocator = (name) => {
  delete locators[name];
  displayLocators();
};

// Generate code
convertCodeBtn.addEventListener('click', () => {
  const framework = document.querySelector('input[name="framework"]:checked').value;
  const input = document.getElementById('inputCode').value.trim();
  
  if (Object.keys(locators).length === 0) {
    alert('Please add at least one locator');
    return;
  }
  
  let code = '';
  
  if (framework === 'selenium-java') {
    code = generateSeleniumJava();
  } else if (framework === 'playwright-ts') {
    code = generatePlaywrightTS();
  } else if (framework === 'plain') {
    code = generatePlainJS();
  }
  
  generatedCode = code;
  codeOutput.textContent = code;
  copyCodeBtn.disabled = false;
  downloadCodeBtn.disabled = false;
});

// Selenium Java generator
function generateSeleniumJava() {
  let code = `import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;
import java.time.Duration;

public class TestCase {
    private WebDriver driver;
    private WebDriverWait wait;

    public void setUp() {
        driver = new ChromeDriver();
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    public void testExecution() {
        try {
            // Locator definitions
`;

  Object.entries(locators).forEach(([name, loc]) => {
    code += generateSeleniumLocator(name, loc);
  });

  code += `
            // Test execution steps
            executeTest();
            
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            tearDown();
        }
    }

    private void executeTest() {
        // Add your test logic here
        // Example:
        // WebElement element = wait.until(ExpectedConditions.elementToBeClickable(getLocator("${Object.keys(locators)[0]}")));
        // element.click();
    }

    ${Object.entries(locators).map(([name, loc]) => `
    private By get${capitalize(name)}Locator() {
        return By.${loc.type}("${loc.value}");
    }`).join('\n')}

    public void tearDown() {
        if (driver != null) {
            driver.quit();
        }
    }

    public static void main(String[] args) {
        TestCase test = new TestCase();
        test.setUp();
        test.testExecution();
    }

    private static String capitalize(String str) {
        return str.substring(0, 1).toUpperCase() + str.substring(1);
    }
}`;

  return code;
}

function generateSeleniumLocator(name, loc) {
  let byType = 'css';
  if (loc.type === 'xpath') byType = 'xpath';
  if (loc.type === 'id') byType = 'id';
  if (loc.type === 'name') byType = 'name';
  if (loc.type === 'class') byType = 'className';
  
  return `
            // ${name}
            By ${name}Locator = By.${byType}("${loc.value}");`;
}

// Playwright TypeScript generator
function generatePlaywrightTS() {
  let code = `import { test, expect, Page, Locator } from '@playwright/test';

class TestPage {
    page: Page;

`;

  Object.entries(locators).forEach(([name, loc]) => {
    code += `    get ${name}(): Locator {
        return this.page.locator('${loc.value}');
    }

`;
  });

  code += `    constructor(page: Page) {
        this.page = page;
    }
}

test.describe('Automated Test Suite', () => {
    let testPage: TestPage;

    test.beforeEach(async ({ page }) => {
        // await page.goto('https://example.com');
        testPage = new TestPage(page);
    });

    test('Test Case 1', async () => {
        // Add your test logic here
        // Example:
        // await testPage.${Object.keys(locators)[0]}.click();
        // await expect(testPage.${Object.keys(locators)[0]}).toBeVisible();
    });

    test('Test Case 2', async () => {
        // Add additional test cases
    });
});`;

  return code;
}

// Plain JavaScript generator
function generatePlainJS() {
  let code = `/**
 * Automated Test Suite - Plain JavaScript
 * Framework: Vanilla JavaScript with async/await
 */

class TestAutomation {
    constructor() {
        this.locators = {
`;

  Object.entries(locators).forEach(([name, loc]) => {
    code += `            ${name}: '${loc.value}',\n`;
  });

  code += `        };
    }

    /**
     * Initialize and run tests
     */
    async init() {
        console.log('🚀 Test Suite Started');
        try {
            await this.testCase1();
            await this.testCase2();
            console.log('✅ All tests completed');
        } catch (error) {
            console.error('❌ Test failed:', error);
        }
    }

    /**
     * Test Case 1: Basic interaction
     */
    async testCase1() {
        console.log('Running Test Case 1...');
        try {
            const element = document.querySelector(this.locators.${Object.keys(locators)[0] || 'element'});
            if (element) {
                element.click();
                console.log('✓ Element clicked successfully');
            } else {
                throw new Error('Element not found');
            }
        } catch (error) {
            console.error('✗ Test Case 1 failed:', error);
            throw error;
        }
    }

    /**
     * Test Case 2: Verify element properties
     */
    async testCase2() {
        console.log('Running Test Case 2...');
        try {
            const element = document.querySelector(this.locators.${Object.keys(locators)[0] || 'element'});
            if (element) {
                const isVisible = element.offsetHeight > 0 && element.offsetWidth > 0;
                console.log('✓ Element visibility verified:', isVisible);
            }
        } catch (error) {
            console.error('✗ Test Case 2 failed:', error);
            throw error;
        }
    }

    /**
     * Helper: Wait for element
     */
    async waitForElement(selector, timeout = 10000) {
        const startTime = Date.now();
        while (Date.now() - startTime < timeout) {
            const element = document.querySelector(selector);
            if (element) return element;
            await new Promise(r => setTimeout(r, 100));
        }
        throw new Error(\`Element \${selector} not found within \${timeout}ms\`);
    }

    /**
     * Helper: Perform action on element
     */
    async performAction(selector, action = 'click') {
        const element = await this.waitForElement(selector);
        switch (action) {
            case 'click':
                element.click();
                break;
            case 'input':
                element.focus();
                break;
            case 'submit':
                if (element.form) element.form.submit();
                break;
            default:
                element[action]?.();
        }
    }
}

// Initialize and run
const automation = new TestAutomation();
automation.init().catch(console.error);`;

  return code;
}

// Copy code to clipboard
copyCodeBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(generatedCode).then(() => {
    alert('Code copied to clipboard!');
  }).catch(() => {
    alert('Failed to copy code');
  });
});

// Download code
downloadCodeBtn.addEventListener('click', () => {
  const framework = document.querySelector('input[name="framework"]:checked').value;
  let filename = 'TestCase';
  let extension = '.java';
  
  if (framework === 'playwright-ts') {
    extension = '.ts';
  } else if (framework === 'plain') {
    extension = '.js';
  }
  
  const blob = new Blob([generatedCode], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${filename}${extension}`;
  a.click();
  URL.revokeObjectURL(url);
});

// Upload CSV
uploadCSVBtn.addEventListener('click', () => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.csv';
  input.onchange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
      const csv = event.target.result;
      // Parse CSV and populate input area
      document.getElementById('inputCode').value = csv;
    };
    reader.readAsText(file);
  };
  input.click();
});

// Helper function
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
