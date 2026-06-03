const form = document.getElementById("registrationForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop default form submission

  // Access form values
  const userName  = form.elements["userName"].value.trim();
  const email     = form.elements["email"].value.trim();
  const eventName = form.elements["eventName"].value;

  // Clear previous errors
  document.getElementById("nameError").textContent  = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("eventError").textContent = "";

  let isValid = true;

  if (!userName) {
    document.getElementById("nameError").textContent = "Name is required.";
    isValid = false;
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("emailError").textContent = "Valid email is required.";
    isValid = false;
  }
  if (!eventName) {
    document.getElementById("eventError").textContent = "Please select an event.";
    isValid = false;
  }

  if (isValid) {
    console.log("Registered:", { userName, email, eventName });
    document.getElementById("successMsg").style.display = "block";
    form.reset();
  }
});
