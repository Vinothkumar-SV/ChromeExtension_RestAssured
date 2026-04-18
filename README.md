# QA Automation Suite Chrome Extension

A comprehensive Chrome DevTools extension for automated QA testing with three powerful features:

## 🎯 Features

### 1. **Auto Test Case Generator** 🤖
- **Record Elements**: Record 360° coverage of page elements
- **Auto-Generate Test Cases**: Creates positive, negative, edge cases, and boundary tests
- **CSV Export**: Download all test cases as CSV for easy integration with test management tools

**How it works:**
1. Navigate to any website
2. Open Chrome DevTools (F12)
3. Go to "Auto Test Gen" tab
4. Click "Start Recording"
5. Interact with page elements (they'll be highlighted)
6. Click "Stop Recording"
7. Select test scenario types (Positive, Negative, Edge, Boundary)
8. Click "Generate Test Cases"
9. Download as CSV

### 2. **Code Converter** 🔄
Convert your test cases into production-ready code in:
- **Selenium with Java**
- **Playwright with TypeScript**
- **Plain JavaScript**

**How it works:**
1. Open "Code Converter" tab
2. Add element locators (CSS, XPath, ID, Name, Class)
3. Select target framework
4. Click "Generate Code"
5. Copy or download the generated code

**Supported Frameworks:**
- Selenium WebDriver (Java)
- Playwright (TypeScript)
- Vanilla JavaScript

### 3. **REST Assured Code Generator** 🔗
Auto-generate REST API test code from Swagger/OpenAPI specifications.

**How it works:**
1. Open "REST Assured" tab
2. Upload your Swagger/OpenAPI JSON file
3. Select endpoints from your API
4. Configure test scenarios:
   - Positive Tests (200, 201, 204)
   - Negative Tests (4xx, 5xx errors)
   - Validation Tests
   - Performance Tests
5. Click "Generate REST Assured Code"
6. Download the generated Java test class

## 📋 Requirements

### For Development
- Chrome/Chromium browser (v90+)
- VS Code or any text editor
- Java 11+ (for REST Assured tests)
- Node.js 14+ (for Playwright tests)

### For Generated Code
**Selenium Java:**
- Java 11+
- Maven or Gradle
- Selenium WebDriver 4.0+
- JUnit 5

**Playwright TypeScript:**
- Node.js 14+
- npm or yarn
- Playwright
- Jest or Mocha

**REST Assured:**
- Java 11+
- Maven
- REST Assured library
- JUnit 5

## 🚀 Installation

### Method 1: Load from Source (Development)
1. Clone/Download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (top right)
4. Click "Load unpacked"
5. Select the `locator-devtools` folder
6. Extension will appear in Chrome DevTools

### Method 2: Package as CRX (Distribution)
```bash
# In Chrome:
1. Go to chrome://extensions/
2. Select "Pack extension"
3. Choose the source directory
4. Generate .crx file
```

## 📁 Project Structure

```
locator-devtools/
├── manifest.json           # Extension configuration
├── devtools.html          # DevTools page
├── devtools.js            # Panel creation
├── panel.html             # Auto Test Gen UI
├── panel.js               # Auto Test Gen logic
├── converter.html         # Code Converter UI
├── converter.js           # Code Converter logic
├── rest-assured.html      # REST Assured UI
├── rest-assured.js        # REST Assured logic
├── utils.js               # Shared utilities
├── pannel.css             # Styling
├── icons/
│   └── icon128.png        # Extension icon
└── README.md              # This file
```

## 🔧 Configuration

### Adding New Frameworks

To add a new framework converter, edit `converter.js`:

```javascript
// Add new case in generateCode()
if (framework === 'my-framework') {
    code = generateMyFramework();
}

// Create generation function
function generateMyFramework() {
    // Generate code here
    return code;
}
```

### Customizing Test Case Templates

Edit `utils.js`:

```javascript
function generateTestCaseTemplate(element, type = 'positive') {
    // Customize test case structure
    return {
        // ... properties
    };
}
```

## 📊 Example Usage

### Example 1: Generate Selenium Tests
```
1. Start Recording on login page
2. Click username field, password field, login button
3. Stop Recording
4. Select "Selenium with Java" framework
5. Add locators:
   - usernameField: By.id("username")
   - passwordField: By.id("password")
   - loginButton: By.css("button.login")
6. Generate Code
7. Download TestCase.java
```

### Example 2: REST API Testing
```
1. Upload your API's Swagger JSON
2. Select GET /users endpoint
3. Check "Positive Tests" and "Validation Tests"
4. Set Base URL: https://api.example.com
5. Generate REST Assured Code
6. Download APITestSuite.java
7. Add to your Maven project and run with JUnit
```

### Example 3: Playwright Tests
```
1. Record elements from a form
2. Select "Playwright with TypeScript"
3. Add element locators
4. Generate Code
5. Download test file
6. Run: npx playwright test test.spec.ts
```

## 🧪 Testing Generated Code

### Running Selenium Tests
```bash
# Assuming Maven project
mvn clean test
```

### Running Playwright Tests
```bash
# Install dependencies
npm install

# Run tests
npx playwright test
```

### Running REST Assured Tests
```bash
# Add to pom.xml:
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>rest-assured</artifactId>
    <version>5.3.1</version>
</dependency>

# Run tests
mvn test -Dtest=APITestSuite
```

## 📝 Tips & Tricks

### Best Practices
1. **Record in Logical Order**: Record elements in the order they interact
2. **Use Meaningful Names**: Give locators descriptive names
3. **Test Type Selection**: Always include negative tests for robustness
4. **Validate Swagger Docs**: Ensure Swagger is valid JSON
5. **Review Generated Code**: Always review before production use

### Performance Tips
1. Disable recording when not in use (saves memory)
2. Clear old recordings regularly
3. Use CSS selectors when possible (faster than XPath)
4. Batch API tests to reduce overhead

### Troubleshooting

**Issue**: Recording not working
- **Solution**: Ensure DevTools is active, page is fully loaded

**Issue**: Locators not found
- **Solution**: Check CSS/XPath syntax, use browser inspector to verify

**Issue**: Generated code has errors
- **Solution**: Verify element locators, check framework dependencies

**Issue**: REST Assured tests fail
- **Solution**: Validate API URL, check API authentication, verify Swagger spec

## 🤝 Contributing

Want to improve this extension? Here's how:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 🐛 Known Issues & Limitations

- Record mode works best with modern JavaScript frameworks
- XPath generation may be slow for deeply nested elements
- REST Assured generation requires valid Swagger 3.0/OpenAPI specs
- Performance tests require stable network conditions

## 📦 Dependencies

All dependencies are embedded in the extension - no external downloads needed!

## 📜 License

MIT License - Feel free to use and modify

## 🎓 Learning Resources

- [Chrome DevTools Extension Docs](https://developer.chrome.com/docs/extensions/)
- [Selenium Documentation](https://selenium.dev/documentation/)
- [Playwright Documentation](https://playwright.dev/)
- [REST Assured Guide](https://rest-assured.io/)
- [Swagger/OpenAPI Specification](https://swagger.io/)

## 💬 Support

For issues, questions, or suggestions:
1. Check the troubleshooting section
2. Review generated code structure
3. Verify your framework versions match requirements
4. Test with a simple example first

## 🔐 Security & Privacy

- No data sent to external servers
- All processing happens locally
- No user tracking
- No cookies or analytics
- Safe to use on any website

---

**Version**: 1.0.0  
**Last Updated**: 2025  
**Compatibility**: Chrome 90+, Chromium-based browsers
