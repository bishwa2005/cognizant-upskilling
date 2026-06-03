// ── Step 1: Add console logging at each stage ─────────────────
async function submitRegistration(userData) {
  console.log("Step 1 — Form submitted with:", userData);

  const statusEl = document.getElementById("status");

  try {
    console.log("Step 2 — Sending fetch request...");
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(userData)
    });
    console.log("Step 3 — Response received, status:", response.status);

    if (!response.ok) {
      console.error("Step 4 — Bad response:", response.statusText);
      throw new Error("Server returned " + response.status);
    }

    const result = await response.json();
    console.log("Step 5 — Parsed result:", result);

    statusEl.textContent = "✅ Registered! ID: " + result.id;
  } catch (err) {
    console.error("Step ERROR —", err.message);
    statusEl.textContent = "❌ Failed: " + err.message;
  }
}
