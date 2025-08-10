$(document).ready(function() {

    // --- FUNCTION TO PERFORM SEARCH ---
    function performSearch() {
        const searchTerm = $('#search').val();
        if (!searchTerm.trim()) {
            $('#results-container').html('<p class="text-center text-gray-600 bg-white/80 p-4 rounded-lg shadow-md border border-gray-200">Please enter something to search for.</p>');
            return;
        }

        // Show loader and clear previous results
        const loader = $('#loader');
        $('#results-container').empty().append(loader);
        loader.removeClass('hidden');

        const wikiApiUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&prop=info&inprop=url&utf8=&format=json`;

        $.ajax({
            url: wikiApiUrl,
            dataType: "jsonp",
            success: function(data) {
                loader.addClass('hidden'); // Hide loader on success
                displayResults(data.query.search);
            },
            error: function(err) {
                loader.addClass('hidden'); // Hide loader on error
                $('#results-container').html('<p class="text-center text-red-600 bg-red-100/80 p-4 rounded-lg shadow-md border border-red-200">Could not connect to Wikipedia. Please try again later.</p>');
                console.error("API Error:", err);
            }
        });
    }

    // --- FUNCTION TO DISPLAY RESULTS ---
    function displayResults(results) {
        const resultsContainer = $('#results-container');
        resultsContainer.empty(); // Clear container before adding new results

        if (results.length === 0) {
            resultsContainer.html('<p class="text-center text-gray-600 bg-white/80 p-4 rounded-lg shadow-md border border-gray-200">No results found. Try a different search term.</p>');
            return;
        }

        results.forEach(function(result) {
            const resultUrl = `https://en.wikipedia.org/?curid=${result.pageid}`;
            const resultCard = `
                <a href="${resultUrl}" target="_blank" class="block bg-white/80 backdrop-blur-sm p-5 rounded-lg shadow-md border border-gray-200 hover:shadow-xl hover:border-indigo-300 hover:-translate-y-1 transition-all duration-300">
                    <h3 class="text-xl font-semibold text-indigo-700 mb-2">${result.title}</h3>
                    <div class="text-gray-600 leading-relaxed">${result.snippet}...</div>
                </a>
            `;
            resultsContainer.append(resultCard);
        });
    }

    // --- EVENT LISTENERS ---

    // 1. Search on button click
    $('#search-btn').on('click', performSearch);

    // 2. Search on pressing "Enter" in the input field
    $('#search').on('keypress', function(e) {
        if (e.which === 13) { // 13 is the keycode for Enter
            performSearch();
        }
    });

});