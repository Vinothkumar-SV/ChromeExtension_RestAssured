# 🔧 FIX: DevTools Panels Not Showing

## Problem
After adding extension to Chrome, the 3 tabs (Auto Test Gen, Code Converter, REST Assured) are not appearing in DevTools.

## Solution

### Step 1: Remove Old Extension
1. Open `chrome://extensions/`
2. Find "QA Automation Suite"
3. Click "Remove"
4. Confirm removal

### Step 2: Clear Cache
1. Press `Ctrl+Shift+Delete` (Windows) or `Cmd+Shift+Delete` (Mac)
2. Select "All time"
3. Check "Cookies and other site data"
4. Click "Clear data"

### Step 3: Reload Extension
1. Open `chrome://extensions/`
2. Enable "Developer mode" (top-right toggle)
3. Click "Load unpacked"
4. Select the `locator-devtools` folder
5. Click "Open"

### Step 4: Verify
1. Open any website
2. Press **F12** to open DevTools
3. You should now see these tabs:
   - ✅ Auto Test Gen
   - ✅ Code Converter
   - ✅ REST Assured

## If Still Not Working

### Option 1: Restart Chrome
1. Close ALL Chrome windows
2. Wait 10 seconds
3. Reopen Chrome
4. Go to any website
5. Press F12

### Option 2: Check Console
1. Press F12 (DevTools)
2. Click "Console" tab
3. You should see messages:
   ```
   ✓ Auto Test Gen panel created
   ✓ Code Converter panel created
   ✓ REST Assured panel created
   All DevTools panels initialized successfully!
   ```

If you see errors instead, check manifest.json and devtools.js are updated.

### Option 3: Hard Refresh
1. In DevTools, right-click refresh button
2. Select "Empty cache and hard refresh"
3. Wait for page to reload
4. Close and reopen DevTools (F12)

## What Was Fixed

✅ **manifest.json**
- Added "tabs" permission
- Removed "wasm-unsafe-eval" CSP
- Added action default_title
- Cleaned up CSP policy

✅ **devtools.js**
- Added proper initialization function
- Added error handling
- Added panel event listeners (onShown, onHidden)
- Improved logging

✅ **background.js** (NEW)
- Added service worker for Manifest V3
- Message handling
- Installation detection

## Technical Details

The issue was that:
1. Manifest V3 requires a service worker (background.js)
2. Panels needed proper initialization
3. CSP policy needed adjustment
4. onShown/onHidden listeners improve reliability

All files have been updated. The extension should now work perfectly!

## Still Having Issues?

Try these troubleshooting steps:

1. **Check file existence:**
   ```
   ✓ manifest.json
   ✓ devtools.html
   ✓ devtools.js
   ✓ panel.html
   ✓ converter.html
   ✓ rest-assured.html
   ✓ background.js (NEW)
   ✓ utils.js
   ✓ pannel.css
   ```

2. **Check manifest.json is valid:**
   - Copy contents to https://jsonlint.com/
   - Should show "Valid JSON"

3. **Check DevTools Console for errors:**
   - F12 → Console tab
   - Look for red error messages
   - Report the exact error

## Success Indicators

When working correctly, you'll see:
✅ 3 tabs appear in DevTools
✅ Console shows "All DevTools panels initialized successfully!"
✅ Clicking tabs shows content
✅ Recording works on Feature 1
✅ Code generation works on Feature 2
✅ Swagger upload works on Feature 3

---

**If this doesn't work, the extension files may need to be reloaded. Try removing and re-adding from chrome://extensions/**
