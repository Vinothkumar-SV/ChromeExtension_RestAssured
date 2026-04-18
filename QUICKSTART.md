# 🚀 QA Automation Suite - Quick Start (60 seconds)

## Installation (30 seconds)

```
1. Open Chrome → chrome://extensions/
2. Click "Developer mode" (top-right toggle)
3. Click "Load unpacked"
4. Select the "locator-devtools" folder
5. Done! ✅
```

## Verify Installation

Open any website and press **F12**, you should see:
- ✅ "Auto Test Gen" tab
- ✅ "Code Converter" tab  
- ✅ "REST Assured" tab

---

## Feature 1: Auto Test Case Generator (30 seconds)

```
1. Open DevTools → "Auto Test Gen"
2. Click "Start Recording"
3. Click elements on the page
4. Click "Stop Recording"
5. Click "Generate Test Cases"
6. Click "Download CSV"
7. ✅ Test cases ready!
```

**Output:** CSV file with test scenarios

---

## Feature 2: Code Converter (30 seconds)

```
1. Open DevTools → "Code Converter"
2. Select framework (Selenium/Playwright/JavaScript)
3. Add locators (name, type, value)
4. Click "Generate Code"
5. Click "Download File"
6. ✅ Code ready to use!
```

**Output:** Java, TypeScript, or JavaScript test file

---

## Feature 3: REST Assured (60 seconds)

```
1. Get your API's Swagger JSON file
2. Open DevTools → "REST Assured"
3. Click "Upload Swagger"
4. Select your swagger.json file
5. Check test scenarios you want
6. Enter Base URL
7. Click "Generate REST Assured Code"
8. Click "Download File"
9. ✅ REST test code ready!
```

**Output:** Java test class with REST tests

---

## Run Generated Code

### Selenium (Java)
```bash
mvn clean test
```

### Playwright (TypeScript)
```bash
npm install
npx playwright test
```

### REST Assured (Java)
```bash
mvn clean test
```

### Plain JavaScript
```bash
node test.js
```

---

## 📚 Full Documentation

- **README.md** - Complete feature documentation
- **SETUP.md** - Detailed installation & setup guide
- **EXAMPLES.md** - Real code examples
- **This file** - Quick reference

---

## 🎯 Common Tasks

| Task | Steps |
|------|-------|
| Generate test cases | Record → Generate → Download CSV |
| Create Selenium code | Add locators → Select framework → Generate |
| Create REST tests | Upload Swagger → Select endpoints → Generate |
| Find element selector | Use browser Inspector (F12) → Right-click element → "Inspect" |
| Get Swagger JSON | Check API docs at `/swagger.json` or `/api-docs` |

---

## ⚡ Pro Tips

1. **Record in Order** - Record elements in execution order
2. **Use CSS** - CSS selectors are faster than XPath
3. **Test Negative Cases** - Always include error scenarios
4. **Validate Swagger** - Use https://editor.swagger.io/ to check JSON
5. **Review Code** - Always review generated code before production

---

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| Extension not showing | F12 → Check tabs, reload page |
| Recording not working | Wait for page load, click page first |
| Locators not found | Use Inspector to verify selector |
| Swagger won't upload | Check file is valid JSON |
| Tests fail | Verify dependencies installed |

---

## 📦 What's Included

✅ Auto Test Case Generator
✅ Code Converter (3 frameworks)
✅ REST Assured Generator
✅ CSS/XPath locator generation
✅ CSV export
✅ Multiple code templates
✅ Swagger/OpenAPI support
✅ Dark theme UI
✅ Full documentation
✅ Example code samples

---

## 🎓 Learn More

**Next Steps:**
1. ✅ Install extension
2. ✅ Try test generation
3. ✅ Generate code
4. ✅ Run code locally
5. ✅ Integrate with CI/CD

**Resources:**
- [Chrome Extensions Guide](https://developer.chrome.com/docs/extensions/)
- [Selenium Tutorial](https://selenium.dev/documentation/)
- [Playwright Docs](https://playwright.dev/)
- [REST Assured Guide](https://rest-assured.io/)

---

## 💡 Use Cases

### E-Commerce Testing
```
Record: login → search → add to cart → checkout
Generate: Selenium tests
Export: CSV for manual testing
Deploy: CI/CD pipeline
```

### API Testing
```
Upload: API Swagger document
Select: All endpoints
Generate: REST Assured tests
Run: Jenkins pipeline
```

### Multi-Framework
```
Record: UI interactions
Generate: Java + TypeScript
Choose: Framework for team
Maintain: Single source (recording)
```

---

**Version:** 1.0.0  
**Status:** Ready to Use ✅  
**Support:** See README.md

Happy Testing! 🎉
