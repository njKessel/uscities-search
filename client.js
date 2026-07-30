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
