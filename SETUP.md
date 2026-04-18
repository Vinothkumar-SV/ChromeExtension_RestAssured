# QA Automation Suite - Installation & Setup Guide

## Quick Start (30 seconds)

### Step 1: Load Extension in Chrome
1. Open Chrome and go to `chrome://extensions/`
2. Turn ON **"Developer mode"** (toggle in top-right)
3. Click **"Load unpacked"**
4. Navigate to and select the `locator-devtools` folder
5. ✅ Extension loaded! Check your DevTools

### Step 2: Verify Installation
1. Open any website (e.g., google.com)
2. Press **F12** (or right-click → Inspect)
3. Look for three new tabs in DevTools:
   - **Auto Test Gen** ✓
   - **Code Converter** ✓
   - **REST Assured** ✓

## 🎬 Feature Setup & First Use

### Feature 1: Auto Test Case Generator

**Requirements:** None - works out of the box!

**First Test:**
```
1. Go to chrome://extensions page
2. Open DevTools (F12)
3. Click "Auto Test Gen" tab
4. Click "Start Recording"
5. Click on the extension list
6. Click "Stop Recording"
7. Click "Generate Test Cases"
8. Click "Download CSV"
9. ✅ Done! Check your Downloads folder
```

**What you'll get:**
- Test cases with unique IDs
- Test scenario descriptions
- Expected results
- CSV file ready for test management tools

---

### Feature 2: Code Converter

**First Conversion:**
```
1. Go to any login page
2. Open DevTools → "Code Converter"
3. Select "Selenium with Java"
4. Add Locators:
   - Name: loginButton
   - Type: CSS
   - Value: button.btn-login
5. Click "Add Locator"
6. Click "Generate Code"
7. Click "Download File"
8. ✅ TestCase.java is ready!
```

**To Run Generated Code:**

**Selenium (Java):**
```bash
# Create Maven project
mvn archetype:generate -DgroupId=com.qa -DartifactId=selenium-tests -DinteractiveMode=false

# Add dependencies to pom.xml:
<dependency>
    <groupId>org.seleniumhq.selenium</groupId>
    <artifactId>selenium-java</artifactId>
    <version>4.15.0</version>
</dependency>
<dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter</artifactId>
    <version>5.9.3</version>
</dependency>

# Install WebDriver
# Download from: https://chromedriver.chromium.org/

# Copy TestCase.java to src/test/java/
# Run: mvn test
```

**Playwright (TypeScript):**
```bash
# Create project
npm init -y
npm install @playwright/test

# Create tests directory
mkdir tests

# Copy generated code
# Create file: tests/test.spec.ts

# Run: npx playwright test
```

**Plain JavaScript:**
```bash
# Create HTML file with script tag:
<script src="test.js"></script>

# Or use with Node.js:
node test.js
```

---

### Feature 3: REST Assured Generator

**Requirements:**
- Java 11+
- Maven installed
- API with Swagger documentation

**First REST Test:**

```
1. Download Swagger JSON from your API
   - Usually at: /api/docs, /swagger.json, /api-docs
   
2. Open DevTools → "REST Assured" tab

3. Click "Upload Swagger"
4. Select your swagger.json file

5. You'll see all API endpoints

6. Check test scenarios:
   ☑ Positive Tests
   ☑ Negative Tests
   ☑ Validation Tests
   ☐ Performance Tests

7. Enter:
   - Base URL: https://api.yourcompany.com
   - API Key: (if needed)

8. Click "Generate REST Assured Code"

9. Click "Download File"

10. Set up Maven project:
```

**Maven Setup for REST Tests:**

```bash
# Create Maven project
mvn archetype:generate \
  -DgroupId=com.qa.api \
  -DartifactId=api-tests \
  -DinteractiveMode=false

cd api-tests

# Add to pom.xml:
<dependency>
    <groupId>io.rest-assured</groupId>
    <artifactId>rest-assured</artifactId>
    <version>5.3.2</version>
</dependency>
<dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter-api</artifactId>
    <version>5.9.3</version>
</dependency>
<dependency>
    <groupId>org.junit.jupiter</groupId>
    <artifactId>junit-jupiter-engine</artifactId>
    <version>5.9.3</version>
</dependency>

# Copy APITestSuite.java to src/test/java/
# Run tests
mvn clean test

# View results
# Reports in: target/surefire-reports/
```

## 📚 Full Setup Examples

### Example Project 1: Selenium with Java

```bash
# 1. Create project structure
mkdir -p qa-automation
cd qa-automation
mvn archetype:generate -DgroupId=com.example -DartifactId=selenium-tests

# 2. Copy pom.xml content:
cat > pom.xml << 'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0">
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.example</groupId>
    <artifactId>selenium-tests</artifactId>
    <version>1.0</version>
    
    <dependencies>
        <dependency>
            <groupId>org.seleniumhq.selenium</groupId>
            <artifactId>selenium-java</artifactId>
            <version>4.15.0</version>
        </dependency>
        <dependency>
            <groupId>org.junit.jupiter</groupId>
            <artifactId>junit-jupiter</artifactId>
            <version>5.9.3</version>
            <scope>test</scope>
        </dependency>
    </dependencies>
</project>
EOF

# 3. Create test directory
mkdir -p src/test/java/com/example

# 4. Copy generated TestCase.java to src/test/java/com/example/

# 5. Download ChromeDriver
# Visit: https://chromedriver.chromium.org/
# Place in project root or add to PATH

# 6. Run tests
mvn clean test
```

### Example Project 2: Playwright with TypeScript

```bash
# 1. Create project
mkdir qa-playwright
cd qa-playwright
npm init -y

# 2. Install Playwright
npm install -D @playwright/test

# 3. Create test directory
mkdir -p tests

# 4. Copy generated .spec.ts file to tests/

# 5. Update package.json:
{
  "scripts": {
    "test": "playwright test",
    "test:debug": "playwright test --debug",
    "test:ui": "playwright test --ui"
  }
}

# 6. Run tests
npm test

# 7. View HTML report
npx playwright show-report
```

### Example Project 3: REST Assured

```bash
# 1. Create project
mkdir qa-rest-api
cd qa-rest-api
mvn archetype:generate \
  -DgroupId=com.qa.api \
  -DartifactId=rest-tests

cd rest-tests

# 2. Update pom.xml with REST Assured dependencies

# 3. Copy generated APITestSuite.java to src/test/java/com/qa/api/

# 4. Run tests
mvn clean test

# 5. Check reports
# Open: target/surefire-reports/index.html
```

## 🔧 Configuration & Customization

### Change Default Base URL
Edit `rest-assured.js`, find:
```javascript
let baseUrl = document.getElementById('baseUrl').value.trim();
```

### Add Custom Test Scenarios
Edit `panel.js`, add checkbox in HTML:
```html
<label>
  <input type="checkbox" id="myCustomTests" checked>
  My Custom Test Type
</label>
```

### Modify Generated Code Templates
Edit converter functions in `converter.js`:
```javascript
function generateSeleniumJava() {
    // Customize the template here
    let code = `your custom template...`;
    return code;
}
```

## 🐛 Troubleshooting

### Issue: Extension not appearing in DevTools
**Solution:**
1. Close and reopen DevTools (F12)
2. Check if Developer mode is ON in chrome://extensions
3. Try reloading the page (Ctrl+R)
4. Restart Chrome if needed

### Issue: Recording not working
**Solution:**
1. Ensure page is fully loaded
2. Click on the page element (outside DevTools)
3. Try simple element first (button, link)
4. Check console for errors (F12 → Console)

### Issue: Generated code has syntax errors
**Solution:**
1. Verify Java version: `java -version` (must be 11+)
2. Check framework versions match in pom.xml
3. Verify locator syntax (CSS must be valid)
4. Manually fix locators if needed

### Issue: Swagger file won't upload
**Solution:**
1. Ensure file is valid JSON (use JSONLint)
2. Check file size (< 10MB recommended)
3. Try renaming to .json extension
4. Validate Swagger at: https://editor.swagger.io/

### Issue: Tests fail with "Element not found"
**Solution:**
1. Inspect element again and copy correct selector
2. Wait for dynamic content to load
3. Use WebDriverWait for elements
4. Check if element is hidden (visibility)

## ✅ Verification Checklist

After installation, verify:

- [ ] Extension appears in DevTools
- [ ] "Start Recording" button works
- [ ] Can generate test cases
- [ ] CSV downloads successfully
- [ ] "Code Converter" tab accessible
- [ ] Can generate Selenium code
- [ ] Can generate Playwright code
- [ ] "REST Assured" tab accessible
- [ ] Can upload Swagger file
- [ ] Can generate REST tests
- [ ] All downloads work

## 🆘 Need Help?

1. **Check README.md** - Full feature documentation
2. **Review examples** - Step-by-step walkthroughs above
3. **Inspect generated code** - Understand the structure
4. **Test incrementally** - Start simple, build up
5. **Validate inputs** - Ensure correct locators/URLs

## 📊 Quick Reference

| Feature | Input | Output | Framework |
|---------|-------|--------|-----------|
| Auto Test Gen | UI Recording | CSV | N/A |
| Code Converter | Locators | Code | Java/TS/JS |
| REST Assured | Swagger JSON | Java Test | REST |

## 🚀 Next Steps

1. ✅ Install extension
2. ✅ Try auto test generation
3. ✅ Generate code in your preferred framework
4. ✅ Set up Maven/Node.js project
5. ✅ Copy generated code
6. ✅ Run tests locally
7. ✅ Integrate with CI/CD (Jenkins, GitHub Actions, etc.)

---

**Happy Testing! 🎉**

For the latest version and updates, check your extension's version in `chrome://extensions/`
