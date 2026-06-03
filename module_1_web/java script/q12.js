async function submitRegistration(userData) {
  const statusEl = document.getElementById("status");
  statusEl.textContent = "Submitting...";

  try {
    // POST request to mock API
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(userData)
    });

    if (!response.ok) throw new Error(`Server error: ${response.status}`);

    const result = await response.json();
    console.log("Server response:", result);

    // Simulate delayed confirmation
    setTimeout(() => {
      statusEl.textContent =
        `✅ Registration successful! ID: ${result.id}`;
      statusEl.style.color = "green";
    }, 1000);

  } catch (error) {
    statusEl.textContent = `❌ Registration failed: ${error.message}`;
    statusEl.style.color = "red";
    console.error(error);
  }
}

// Call on form submit
document.getElementById("registrationForm").addEventListener("submit", e => {
  e.preventDefault();
  const userData = {
    name:  e.target.elements["userName"].value,
    email: e.target.elements["email"].value,
    event: e.target.elements["eventName"].value,
  };
  submitRegistration(userData);
});

