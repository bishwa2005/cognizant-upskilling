const MOCK_API = "https://jsonplaceholder.typicode.com/posts?_limit=5";

function showSpinner(show) {
  document.getElementById("spinner").style.display = show ? "block" : "none";
}

showSpinner(true);
fetch(MOCK_API)
  .then(response => {
    if (!response.ok) throw new Error("Network error: " + response.status);
    return response.json();
  })
  .then(data => {
    showSpinner(false);
    console.log("Events fetched:", data);
    renderEvents(data);
  })
  .catch(error => {
    showSpinner(false);
    console.error("Failed to fetch events:", error.message);
  });
