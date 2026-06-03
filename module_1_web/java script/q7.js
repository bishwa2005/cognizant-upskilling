const events = [
  { id: 1, name: "Music Night",    category: "Music",    seats: 10 },
  { id: 2, name: "React Workshop", category: "Tech",     seats: 5  },
  { id: 3, name: "Yoga Session",   category: "Wellness", seats: 0  },
];

function renderEvents(eventsArr) {
  const container = document.querySelector("#event-container");
  container.innerHTML = "";   // clear before re-render

  eventsArr.forEach(event => {
    // Create card
    const card = document.createElement("div");
    card.classList.add("event-card");
    if (event.seats === 0) card.classList.add("full");
    card.setAttribute("data-id", event.id);

    // Populate card
    card.innerHTML = `
      <h3>${event.name}</h3>
      <p>Category: ${event.category}</p>
      <p id="seats-${event.id}">Seats: ${event.seats}</p>
      <button onclick="handleRegister(${event.id})"
        ${event.seats === 0 ? "disabled" : ""}>
        ${event.seats === 0 ? "Full" : "Register"}
      </button>
      <button onclick="handleCancel(${event.id})">Cancel</button>
    `;
    container.appendChild(card);
  });
}

function handleRegister(id) {
  const event = events.find(e => e.id === id);
  if (event && event.seats > 0) {
    event.seats--;
    renderEvents(events);   // re-render to reflect change
  }
}

function handleCancel(id) {
  const event = events.find(e => e.id === id);
  if (event) {
    event.seats++;
    renderEvents(events);
  }
}

// Initial render
renderEvents(events);
