const btn = document.getElementById('get');
const out = document.getElementById('output');

btn.addEventListener('click', () => {
  // Evaluate code in inspected (page) context to compute locators for $0 (selected element)
  const script = `
    (function(){
      const el = $0;
      if(!el) return { error: "No element selected in Elements panel. Select an element and try again." };

      // CSS path generator
      function cssPath(el){
        if (!(el instanceof Element)) return;
        const path = [];
        while (el.nodeType === Node.ELEMENT_NODE) {
          let selector = el.nodeName.toLowerCase();
          if (el.id) {
            selector += "#" + el.id;
            path.unshift(selector);
            break;
          } else {
            let sib = el, nth = 1;
            while (sib = sib.previousElementSibling) {
              if (sib.nodeName.toLowerCase() == selector) nth++;
            }
            if (nth !== 1) selector += ":nth-of-type(" + nth + ")";
          }
          path.unshift(selector);
          el = el.parentNode;
        }
        return path.join(" > ");
      }

      // XPath generator
      function getXPathForElement(el) {
        if (el.id) return 'id("' + el.id + '")';
        const parts = [];
        while (el && el.nodeType === Node.ELEMENT_NODE) {
          let index = 0;
          let sibling = el.previousSibling;
          while (sibling) {
            if (sibling.nodeType === Node.ELEMENT_NODE && sibling.nodeName === el.nodeName) index++;
            sibling = sibling.previousSibling;
          }
          const tagName = el.nodeName.toLowerCase();
          const nth = (index ? '[' + (index+1) + ']' : '');
          parts.unshift(tagName + nth);
          el = el.parentNode;
        }
        return '/' + parts.join('/');
      }

      return {
        css: cssPath(el),
        xpath: getXPathForElement(el),
        tag: el.tagName,
        text: el.textContent ? el.textContent.trim().slice(0,200) : ''
      };
    })()
  `;

  chrome.devtools.inspectedWindow.eval(script, {useContentScriptContext: true}, (result, isException) => {
    if (isException) {
      out.textContent = "Error evaluating locator: " + JSON.stringify(isException);
      return;
    }
    if (result && result.error) {
      out.textContent = result.error;
      return;
    }
    // display results and add copy buttons
    const display = [
      "Tag: " + result.tag,
      "Text (first 200 chars): " + result.text,
      "",
      "CSS selector:",
      result.css,
      "",
      "XPath:",
      result.xpath
    ].join('\\n');

    out.textContent = display;

    // auto copy css to clipboard (optional)
    navigator.clipboard?.writeText(result.css).catch(()=>{});
  });
});
