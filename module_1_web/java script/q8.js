const events = [
  { id:1, name:"Music Night",    category:"Music",   seats:10 },
  { id:2, name:"React Workshop", category:"Tech",    seats:5  },
  { id:3, name:"Yoga Session",   category:"Wellness",seats:8  },
];

function renderEvents(list) {
  const container = document.querySelector("#event-container");
  container.innerHTML = list.map(e =>
    `<div class="event-card">
      <h3>${e.name}</h3>
      <p>${e.category} — ${e.seats} seats</p>
      <button onclick="handleRegister(${e.id})"
        ${e.seats===0?"disabled":""}>Register</button>
    </div>`
  ).join("");
}

function handleRegister(id) {
  const event = events.find(e => e.id === id);
  if (event && event.seats > 0) {
    event.seats--;
    applyFilters();
    alert(`Registered for ${event.name}!`);
  }
}

function applyFilters() {
  const category = document.querySelector("#categoryFilter").value;
  const search   = document.querySelector("#searchBox").value.toLowerCase();
  const filtered = events.filter(e => {
    const matchCat  = category === "all" || e.category === category;
    const matchName = e.name.toLowerCase().includes(search);
    return matchCat && matchName;
  });
  renderEvents(filtered);
}

// onchange: filter by category dropdown
document.querySelector("#categoryFilter").onchange = applyFilters;

// keydown: live search by event name
document.querySelector("#searchBox").addEventListener("keydown", () => {
  // slight delay to capture the typed character
  setTimeout(applyFilters, 50);
});

renderEvents(events);
