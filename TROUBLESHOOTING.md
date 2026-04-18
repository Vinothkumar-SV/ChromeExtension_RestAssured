# Troubleshooting & FAQ Guide

## 🔴 Common Issues & Solutions

### Issue 1: Extension doesn't appear in DevTools

**Symptoms:**
- Tab not visible in DevTools
- Extension not showing in chrome://extensions

**Solutions:**
```
1. Close DevTools (F12) completely
2. Go to chrome://extensions/
3. Check "Developer mode" is ON (top-right)
4. Find "QA Automation Suite" in list
5. Click refresh icon next to extension
6. Reopen DevTools (F12)
```

**If still not working:**
```
1. Unload extension (toggle off)
2. Close all Chrome windows
3. Reopen Chrome
4. Load unpacked again
5. Restart DevTools
```

---

### Issue 2: Recording mode not working

**Symptoms:**
- "Start Recording" button doesn't respond
- Elements not being captured
- No highlight on click

**Causes & Solutions:**

**Cause 1: DevTools not active**
```
✓ Keep DevTools window active/focused
✓ Click on page content, not on DevTools
✓ Ensure page is fully loaded
```

**Cause 2: Page using shadow DOM**
```
✓ Use browser Inspector to find correct selector
✓ Try CSS selector instead of XPath
✓ Check if element is inside iframe
```

**Cause 3: JavaScript framework issue**
```
✓ Hard refresh page (Ctrl+Shift+R)
✓ Clear browser cache
✓ Try on simpler page first
✓ Check console for errors (F12 → Console)
```

---

### Issue 3: Generated test code has syntax errors

**Symptoms:**
- "Cannot find symbol" error
- Import errors
- Compilation fails

**Solutions:**

**For Selenium/Java:**
```
1. Check Java version: java -version
   ✓ Must be 11 or higher
   
2. Verify Maven pom.xml has:
   ✓ Selenium dependency
   ✓ JUnit 5 dependency
   ✓ Java compiler version 11+
   
3. Check locator syntax:
   ✓ CSS: #id, .class, button[type="submit"]
   ✓ XPath: //button[@id="login"]
   ✓ ID: username (for By.id)
```

**For Playwright/TypeScript:**
```
1. Install Node modules:
   npm install
   
2. Check TypeScript version:
   npm list typescript
   
3. Install Playwright:
   npm install @playwright/test
   
4. Verify locators are valid CSS selectors
```

**For Plain JavaScript:**
```
1. Check browser compatibility
2. Verify CSS selectors (use Inspector)
3. Check for syntax errors in console
```

---

### Issue 4: CSV download fails

**Symptoms:**
- Download button disabled
- File won't download
- Empty file downloaded

**Solutions:**
```
1. Generate test cases first (see "Generate Test Cases" is enabled)
2. Check browser download settings
3. Ensure storage space available
4. Try different browser
5. Clear browser cache
```

**Verify:**
```javascript
// Check if test cases generated
console.log('Test cases:', generatedTestCases.length);
```

---

### Issue 5: REST Assured - Swagger upload fails

**Symptoms:**
- "Invalid JSON" error
- File not accepted
- No endpoints appear

**Solutions:**

**Check Swagger file:**
```
1. Validate at: https://editor.swagger.io/
2. Must be valid JSON format
3. Must have "paths" object
4. File size < 10MB
5. Use .json extension
```

**Common Swagger issues:**
```
❌ YAML format (convert to JSON first)
❌ Missing "paths" section
❌ Invalid JSON syntax
❌ File is empty
✓ Swagger 2.0 compatible
✓ OpenAPI 3.0 compatible
```

**To get Swagger:**
```
Check your API docs for:
GET /swagger.json
GET /api-docs
GET /v1/docs
GET /api/swagger.json
```

---

### Issue 6: Generated REST tests fail

**Symptoms:**
- 401 Unauthorized
- 404 Not Found
- Connection timeout
- Invalid response

**Solutions:**

**Authentication issues:**
```
1. Get API key/token from your API team
2. Update in "API Key" field
3. Format: "Bearer YOUR_TOKEN" or "YOUR_API_KEY"
4. Check token expiration
5. Verify auth header name
```

**Endpoint issues:**
```
1. Verify Base URL is correct
2. Check Swagger has correct paths
3. Ensure API is running
4. Test endpoint with Postman first
5. Check firewall/proxy settings
```

**Test data issues:**
```
1. Use real IDs (not "id123")
2. Ensure test data exists
3. Check required fields
4. Verify data format matches API
```

---

### Issue 7: Selenium tests can't find elements

**Symptoms:**
- "NoSuchElementException"
- "TimeoutException"
- Element found but action fails

**Solutions:**

**Element not found:**
```java
// Use wait instead of findElement
WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));
WebElement element = wait.until(
    ExpectedConditions.presenceOfElementLocated(By.id("myId"))
);
```

**Verify selector:**
```
1. Open browser Inspector (F12)
2. Right-click element → "Inspect"
3. Copy CSS selector
4. Test in Console: document.querySelector("YOUR_SELECTOR")
5. Should return element
```

**Element not clickable:**
```java
// Wait for element to be clickable
WebElement element = wait.until(
    ExpectedConditions.elementToBeClickable(By.id("myId"))
);
element.click();
```

---

### Issue 8: Playwright tests timeout

**Symptoms:**
- "Timeout waiting for..."
- Tests run very slowly
- Many failures

**Solutions:**

**Increase timeout:**
```typescript
// Global timeout
test.setTimeout(60000); // 60 seconds

// For specific waitFor
await page.waitForSelector('#element', { timeout: 30000 });
```

**Wait for elements:**
```typescript
// Wait for navigation
await page.waitForURL('**/dashboard');

// Wait for condition
await expect(page.locator('.message')).toBeVisible();
```

**Check network:**
```
1. Verify internet connection
2. Check if website is loading slowly
3. Run tests with --headed flag to observe
4. Add delays: await page.waitForTimeout(1000);
```

---

### Issue 9: Extension using too much memory

**Symptoms:**
- Chrome slowing down
- DevTools sluggish
- High CPU usage

**Solutions:**
```
1. Click "Clear All" in Auto Test Gen
2. Close unused DevTools tabs
3. Restart Chrome
4. Limit recorded elements (< 100)
5. Avoid recording very large pages
```

---

### Issue 10: Generated code doesn't match my framework

**Symptoms:**
- Code uses wrong imports
- Method names don't match
- Syntax incompatible

**Solutions:**
```
1. Edit converter.js to customize template
2. Add framework-specific helper methods
3. Update imports to match your setup
4. Verify dependencies in pom.xml/package.json
5. Create custom template if needed
```

---

## ❓ Frequently Asked Questions

### Q: Do I need Java installed?
**A:** Only if you're running Selenium or REST Assured tests (not for recording or Playwright)

### Q: Can I use this for mobile apps?
**A:** No, only for web applications. For mobile, check Appium or Detox.

### Q: Does it work offline?
**A:** Yes! All processing happens locally. No internet required.

### Q: Can I share generated code?
**A:** Yes! Code is standard Java/TypeScript/JavaScript.

### Q: Is my data private?
**A:** Yes! No data leaves your computer. Everything runs locally.

### Q: Can I undo recordings?
**A:** Click "Clear All" to delete. No undo - be careful!

### Q: What if I find a bug?
**A:** Check troubleshooting above. Review generated code for issues.

### Q: Can I edit generated code?
**A:** Yes! Generated code is fully editable. Add custom logic as needed.

### Q: Works with SPA frameworks?
**A:** Yes! React, Vue, Angular all work. May need WebDriver waits.

### Q: Can I use with CI/CD?
**A:** Yes! See SETUP.md for Jenkins/GitHub Actions integration.

### Q: Multiple people testing?
**A:** Each person generates their own code. Share via git/version control.

---

## 🔍 Debugging Tips

### Enable Console Logging

**In extension code:**
```javascript
console.log('Recording started:', recordedElements);
console.log('Generated test cases:', generatedTestCases);
console.log('Code output:', generatedCode);
```

### View DevTools Errors

```
1. F12 (DevTools)
2. Click "Console" tab
3. Look for red errors
4. Check extension name in errors
5. Follow error stack trace
```

### Test Selectors

```javascript
// In browser console:
document.querySelector('#myId')              // Single element
document.querySelectorAll('.myClass')        // Multiple elements
document.evaluate('//button', document)      // XPath

// Should return element(s), not null
```

### Debug REST Tests

```java
// Add detailed logging
given()
    .log().all()                          // Log request
.when()
    .get("/endpoint")
.then()
    .log().all()                          // Log response
    .statusCode(200);
```

---

## 📊 Performance Optimization

### Faster Recording
- Use simple CSS selectors
- Record fewer elements
- Clear old recordings

### Faster Code Generation
- Fewer locators
- Simpler scenarios
- Smaller Swagger files

### Faster Test Execution
- Use waits instead of sleeps
- Parallel test execution
- Minimal test data

---

## 🆘 Get More Help

1. **Read Documentation**: README.md, SETUP.md, EXAMPLES.md
2. **Check Examples**: EXAMPLES.md has working code samples
3. **Verify Setup**: SETUP.md has detailed instructions
4. **Test Simple**: Start with simple page/API first
5. **Review Code**: Inspect generated code for issues

---

## 📝 Reporting Issues

When reporting problems, include:
```
1. What you were trying to do
2. What happened instead
3. Any error messages
4. Browser and OS version
5. Extension version (from chrome://extensions)
6. Steps to reproduce
```

---

**Still stuck?** Review SETUP.md and EXAMPLES.md for detailed walkthroughs!
