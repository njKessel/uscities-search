const BASE_URL = "https://uscities-microservices-btbjbebtdte6edcj.canadacentral-01.azurewebsites.net";

var searchInput = document.getElementById('searchInput');
var searchBtn = document.getElementById('searchBtn');
var responsesElm = document.getElementById('responses');

// Sanitize fields before HTML rendering
function data_sanitize(v) {
    return DOMPurify.sanitize(typeof v === 'string' ? v : '');
}

// Convert JSON data into an HTML table
function json2htmltable(data) {
    if (!Array.isArray(data) || data.length === 0) return "No cities found";
    var rows = data.map(function (c) {
        return "<tr><td>" + data_sanitize(c.city) + "</td><td>" + data_sanitize(c.state_name) +
        "</td><td>" + data_sanitize(c.zips) + "</td></tr>";
    }).join('');
    return "<table><tr><th>City</th><th>State</th><th>Zips</th></tr>" + rows + "</table>";
}

// Display search results using the table renderer
function displaySearch(data) {
    if (!responsesElm) {
        console.log('Error in getting "responses"');
        return;
    }
    responsesElm.innerHTML = json2htmltable(data);
}

// Main search fetch function
async function search() {
  const query = searchInput.value.trim();
  if (!query) return;
  console.log(`Debug>query: ${query}`);
  try {
    const response = await fetch(`${BASE_URL}/uscities-search/${encodeURIComponent(query)}`);
    if (!response.ok) {
      throw new Error(`Unexpected status ${response.status}`);
    }
    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error('Malformed response');
    }
    displaySearch(data);
  } catch (err) {
    console.log(`Debug>search error: ${err.message}`);
    if (responsesElm) {
        responsesElm.textContent = 'Error: could not load results.';
    }
  }
}

// Event listener for explicit Search button click
searchBtn.addEventListener('click', function () {
    search();
});

// Instant Ajax Request with >=2 character requirement and ~300ms debounce timer
var debounceTimer = null;
searchInput.addEventListener('keyup', function (event) {
    if (event.key === 'Enter') {
        clearTimeout(debounceTimer);
        search();
        searchInput.value = '';
        return;
    }
    clearTimeout(debounceTimer);
    var query = searchInput.value.trim();
    if (query.length < 2) return;
    debounceTimer = setTimeout(search, 300);
});