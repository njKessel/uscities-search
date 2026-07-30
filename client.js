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

const BASE_URL = "https://uscities-microservices-btbjbebtdte6edcj.canadacentral-01.azurewebsites.net";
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

var debounceTimer = null;
searchInput.addEventListener('keyup', function (event) {
    if (event.key === 'Enter') {
        clearTimeout(debounceTimer);
        search();
        searchInput.value = ''; // clear the field after an explicit Enter search
        return;
    }
    clearTimeout(debounceTimer);
    var query = searchInput.value.trim();
    if (query.length < 2) return; // AC5: need at least 2 characters before suggesting
    debounceTimer = setTimeout(search, 300); // AC7: debounce ~300ms after the last keystroke
});

var responsesElm = document.getElementById('responses');
function displaySearch(data) {
    if(!responsesElm) {
        console.log('Error in getting "responses"');
        return;
    }
    // AC1/AC2: matches found - this version only shows the raw JSON text
    // AC3: no matches - explicit message instead of a blank/empty display
    // textContent for now
    responsesElm.textContent = data.length === 0 ? 'No cities found' : JSON.stringify(data, null, 2);
}