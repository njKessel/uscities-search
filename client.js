var searchInput = document.getElementById('searchInput');
var searchBtn = document.getElementById('searchBtn');

function executeDebugSearch() {
    const query = searchInput.value.trim();
    if (!query) return;
    
    console.log(`Debug>query: ${query}`);
}

searchBtn.addEventListener('click', function () {
    executeDebugSearch();
});

searchInput.addEventListener('keyup', function (event) {
    if (event.key === 'Enter') {
        executeDebugSearch();
    }
});

const BASE_URL = "uscities-microservices-btbjbebtdte6edcj.canadacentral-01.azurewebsites.net";
async function search() {
  const query = searchInput.value.trim();
  if (!query) return; // AC9: empty/whitespace-only queries never reach fetch()
  console.log(`Debug>query: ${query}`); // for UI testing only
  try {
    const response = await fetch(`${BASE_URL}/uscities-search/${encodeURIComponent(query)}`);
    if (!response.ok) {
      throw new Error(`Unexpected status ${response.status}`); // AC4/AC11: fail safely
    }
    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error('Malformed response'); // AC10: validate shape before display
    }
    displaySearch(data);
  } catch (err) {
    console.log(`Debug>search error: ${err.message}`);
    responses.textContent = 'Error: could not load results.'; // AC4/AC11
  }
}

function data_sanitize(v) {
    return DOMPurify.sanitize(typeof v === 'string' ? v : '');
}

function json2htmltable(data) {
    if (!Array.isArray(data) || data.length === 0) return "No cities found"; // AC10/AC11
    var rows = data.map(function (c) {
        return "<tr><td>" + data_sanitize(c.city) + "</td><td>" + data_sanitize(c.state_name) +
        "</td><td>" + data_sanitize(c.zips) + "</td></tr>";
    }).join('');
    return "<table><tr><th>City</th><th>State</th><th>Zips</th></tr>" + rows + "</table>";
}