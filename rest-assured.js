const uploadSwaggerBtn = document.getElementById('uploadSwagger');
const swaggerFile = document.getElementById('swaggerFile');
const swaggerStatus = document.getElementById('swaggerStatus');
const endpointsList = document.getElementById('endpointsList');
const endpointSelect = document.getElementById('endpointSelect');
const endpointDetails = document.getElementById('endpointDetails');
const generateRestCodeBtn = document.getElementById('generateRestCode');
const copyRestCodeBtn = document.getElementById('copyRestCode');
const downloadRestCodeBtn = document.getElementById('downloadRestCode');
const restCodeOutput = document.getElementById('restCodeOutput');

let swaggerDoc = null;
let endpoints = [];
let generatedRestCode = '';

// Upload Swagger
uploadSwaggerBtn.addEventListener('click', () => {
  swaggerFile.click();
});

swaggerFile.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = (event) => {
    try {
      swaggerDoc = JSON.parse(event.target.result);
      parseSwagger();
      swaggerStatus.innerHTML = `✅ Swagger loaded: ${swaggerDoc.info?.title || 'API'}`;
    } catch (err) {
      alert('Invalid JSON file: ' + err.message);
    }
  };
  reader.readAsText(file);
});

// Parse Swagger document
function parseSwagger() {
  endpoints = [];
  const paths = swaggerDoc.paths || {};
  
  Object.entries(paths).forEach(([path, methods]) => {
    Object.entries(methods).forEach(([method, details]) => {
      if (['get', 'post', 'put', 'delete', 'patch'].includes(method.toLowerCase())) {
        endpoints.push({
          path,
          method: method.toUpperCase(),
          summary: details.summary || `${method.toUpperCase()} ${path}`,
          description: details.description || '',
          parameters: details.parameters || [],
          requestBody: details.requestBody || null,
          responses: details.responses || {},
          operationId: details.operationId || ''
        });
      }
    });
  });
  
  displayEndpoints();
  populateEndpointSelect();
}

// Display endpoints
function displayEndpoints() {
  if (endpoints.length === 0) {
    endpointsList.innerHTML = '<p style="color: #999;">No endpoints found in Swagger document.</p>';
    return;
  }
  
  let html = '<table><thead><tr><th>Method</th><th>Path</th><th>Summary</th></tr></thead><tbody>';
  endpoints.forEach((ep, idx) => {
    html += `
      <tr onclick="selectEndpoint(${idx})" style="cursor: pointer;">
        <td><span class="badge badge-${ep.method.toLowerCase()}">${ep.method}</span></td>
        <td>${ep.path}</td>
        <td>${ep.summary}</td>
      </tr>
    `;
  });
  html += '</tbody></table>';
  endpointsList.innerHTML = html;
}

// Populate endpoint select
function populateEndpointSelect() {
  endpointSelect.innerHTML = '<option value="">-- Select an endpoint --</option>';
  endpoints.forEach((ep, idx) => {
    const option = document.createElement('option');
    option.value = idx;
    option.textContent = `${ep.method} ${ep.path}`;
    endpointSelect.appendChild(option);
  });
}

// Select endpoint
window.selectEndpoint = (idx) => {
  endpointSelect.value = idx;
  displayEndpointDetails(idx);
};

// Display endpoint details
endpointSelect.addEventListener('change', (e) => {
  if (e.target.value) {
    displayEndpointDetails(parseInt(e.target.value));
  }
});

function displayEndpointDetails(idx) {
  const ep = endpoints[idx];
  if (!ep) return;
  
  let html = `
    <div class="endpoint-detail">
      <h4>${ep.method} ${ep.path}</h4>
      <p>${ep.description}</p>
      
      <h5>Parameters:</h5>
      ${ep.parameters.length > 0 ? 
        `<ul>${ep.parameters.map(p => `<li><strong>${p.name}</strong> (${p.in}): ${p.required ? '* Required' : 'Optional'}</li>`).join('')}</ul>` 
        : '<p>No parameters</p>'}
      
      <h5>Request Body:</h5>
      ${ep.requestBody ? `<pre>${JSON.stringify(ep.requestBody, null, 2)}</pre>` : '<p>No request body</p>'}
      
      <h5>Responses:</h5>
      <ul>
        ${Object.entries(ep.responses).map(([code, res]) => `<li><strong>${code}</strong>: ${res.description}</li>`).join('')}
      </ul>
    </div>
  `;
  
  endpointDetails.innerHTML = html;
}

// Generate REST Assured code
generateRestCodeBtn.addEventListener('click', () => {
  const baseUrl = document.getElementById('baseUrl').value.trim();
  const apiKey = document.getElementById('apiKey').value.trim();
  const positiveTests = document.getElementById('positiveTests').checked;
  const negativeTests = document.getElementById('negativeTests').checked;
  const validationTests = document.getElementById('validationTests').checked;
  const performanceTests = document.getElementById('performanceTests').checked;
  
  if (!swaggerDoc) {
    alert('Please upload a Swagger document first');
    return;
  }
  
  if (!baseUrl) {
    alert('Please enter a Base URL');
    return;
  }
  
  generatedRestCode = generateRestAssuredCode({
    baseUrl,
    apiKey,
    positiveTests,
    negativeTests,
    validationTests,
    performanceTests,
    endpoints
  });
  
  restCodeOutput.textContent = generatedRestCode;
  copyRestCodeBtn.disabled = false;
  downloadRestCodeBtn.disabled = false;
});

function generateRestAssuredCode(config) {
  let code = `import io.restassured.RestAssured;
import io.restassured.response.Response;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import static io.restassured.RestAssured.*;
import static org.hamcrest.Matchers.*;
import java.util.HashMap;
import java.util.Map;

@DisplayName("REST API Test Suite - Auto Generated")
public class APITestSuite {

    @BeforeAll
    public static void setUp() {
        RestAssured.baseURI = "${config.baseUrl}";
        RestAssured.basePath = "";
        RestAssured.port = 443;
        RestAssured.useRelaxedHTTPSValidation();
        
        ${config.apiKey ? `RestAssured.authentication = basic("user", "${config.apiKey}");` : '// Add authentication if needed'}
    }

    // ================ TEST CASES ================
`;

  config.endpoints.forEach((ep, idx) => {
    if (config.positiveTests) {
      code += generatePositiveTest(ep, idx);
    }
    if (config.negativeTests) {
      code += generateNegativeTest(ep, idx);
    }
    if (config.validationTests) {
      code += generateValidationTest(ep, idx);
    }
    if (config.performanceTests) {
      code += generatePerformanceTest(ep, idx);
    }
  });

  code += `
    // ================ UTILITY METHODS ================
    
    private static Map<String, Object> getRequestBody() {
        Map<String, Object> body = new HashMap<>();
        // Add your request body parameters
        return body;
    }
    
    private static void logResponse(Response response) {
        System.out.println("Status Code: " + response.getStatusCode());
        System.out.println("Response Time: " + response.getTime() + "ms");
        System.out.println("Body: " + response.getBody().asString());
    }
}`;

  return code;
}

function generatePositiveTest(ep, idx) {
  const testName = ep.operationId || `test${ep.method}${idx}Positive`;
  
  return `
    @Test
    @DisplayName("${ep.summary || 'Positive Test for ' + ep.method + ' ' + ep.path}")
    public void ${testName}() {
        Response response = 
            given()
                .contentType("application/json")
                ${ep.parameters.length > 0 ? `.queryParam("param", "value")` : ''}
            .when()
                .${ep.method.toLowerCase()}("${ep.path}")
            .then()
                .statusCode(anyOf(is(200), is(201), is(204)))
                .extract()
                .response();
        
        logResponse(response);
        assert response.getStatusCode() < 400;
    }
`;
}

function generateNegativeTest(ep, idx) {
  const testName = ep.operationId ? `${ep.operationId}Negative` : `test${ep.method}${idx}Negative`;
  
  return `
    @Test
    @DisplayName("Negative Test - ${ep.method} ${ep.path}")
    public void ${testName}() {
        Response response = 
            given()
                .contentType("application/json")
            .when()
                .${ep.method.toLowerCase()}("${ep.path}/invalid")
            .then()
                .extract()
                .response();
        
        int statusCode = response.getStatusCode();
        assert statusCode >= 400 && statusCode < 600 : "Expected 4xx or 5xx error, got " + statusCode;
    }
`;
}

function generateValidationTest(ep, idx) {
  const testName = ep.operationId ? `${ep.operationId}Validation` : `test${ep.method}${idx}Validation`;
  
  return `
    @Test
    @DisplayName("Validation Test - ${ep.method} ${ep.path}")
    public void ${testName}() {
        given()
            .contentType("application/json")
        .when()
            .${ep.method.toLowerCase()}("${ep.path}")
        .then()
            .statusCode(anyOf(is(200), is(201), is(204), is(400), is(401)))
            .header("Content-Type", containsStringIgnoringCase("application/json"))
            .time(lessThan(5000L));
    }
`;
}

function generatePerformanceTest(ep, idx) {
  const testName = ep.operationId ? `${ep.operationId}Performance` : `test${ep.method}${idx}Performance`;
  
  return `
    @Test
    @DisplayName("Performance Test - ${ep.method} ${ep.path}")
    public void ${testName}() {
        long startTime = System.currentTimeMillis();
        
        given()
            .contentType("application/json")
        .when()
            .${ep.method.toLowerCase()}("${ep.path}")
        .then()
            .statusCode(lessThan(500))
            .time(lessThan(3000L));
        
        long duration = System.currentTimeMillis() - startTime;
        System.out.println("Request completed in " + duration + "ms");
    }
`;
}

// Copy code
copyRestCodeBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(generatedRestCode).then(() => {
    alert('Code copied to clipboard!');
  }).catch(() => {
    alert('Failed to copy code');
  });
});

// Download code
downloadRestCodeBtn.addEventListener('click', () => {
  const blob = new Blob([generatedRestCode], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `APITestSuite_${new Date().getTime()}.java`;
  a.click();
  URL.revokeObjectURL(url);
});
