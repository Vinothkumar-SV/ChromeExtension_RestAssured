// Runs in the DevTools page context. Create panels for the three main features

function initializePanels() {
  // Auto Test Gen Panel
  chrome.devtools.panels.create(
    "Auto Test Gen",
    "",
    "panel.html",
    function(panel) {
      console.log("✓ Auto Test Gen panel created");
      panel.onShown.addListener(function() {
        console.log("Auto Test Gen panel is now visible");
      });
      panel.onHidden.addListener(function() {
        console.log("Auto Test Gen panel hidden");
      });
    }
  );

  // Code Converter Panel
  chrome.devtools.panels.create(
    "Code Converter",
    "",
    "converter.html",
    function(panel) {
      console.log("✓ Code Converter panel created");
      panel.onShown.addListener(function() {
        console.log("Code Converter panel is now visible");
      });
      panel.onHidden.addListener(function() {
        console.log("Code Converter panel hidden");
      });
    }
  );

  // REST Assured Panel
  chrome.devtools.panels.create(
    "REST Assured",
    "",
    "rest-assured.html",
    function(panel) {
      console.log("✓ REST Assured panel created");
      panel.onShown.addListener(function() {
        console.log("REST Assured panel is now visible");
      });
      panel.onHidden.addListener(function() {
        console.log("REST Assured panel hidden");
      });
    }
  );

  console.log("All DevTools panels initialized successfully!");
}

// Initialize panels when DevTools loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializePanels);
} else {
  initializePanels();
}
