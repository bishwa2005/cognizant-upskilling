const events = [
  { name: "Music Night",    category: "Music",    seats: 10 },
  { name: "Jazz Evening",   category: "Music",    seats: 5  },
  { name: "React Workshop", category: "Tech",     seats: 20 },
  { name: "Yoga Session",   category: "Wellness", seats: 15 },
];

// ── addEvent ──────────────────────────────────────────────────
function addEvent(eventsArr, name, category, seats) {
  eventsArr.push({ name, category, seats });
  console.log(`Event "${name}" added.`);
}

// ── registerUser ──────────────────────────────────────────────
function registerUser(event, userName) {
  if (event.seats > 0) {
    event.seats--;
    console.log(`${userName} registered for "${event.name}". Seats left: ${event.seats}`);
  } else {
    console.log(`Sorry, "${event.name}" is full.`);
  }
}

// ── filterEventsByCategory (Higher-Order Function) ────────────
function filterEventsByCategory(eventsArr, category, callback) {
  const filtered = eventsArr.filter(e => e.category === category);
  callback(filtered);
}

// ── Closure: track registrations per category ──────────────────
function createCategoryTracker(category) {
  let totalRegistrations = 0;   // closed-over variable
  return {
    register() {
      totalRegistrations++;
      console.log(`[${category}] Total registrations: ${totalRegistrations}`);
    },
    getTotal() { return totalRegistrations; }
  };
}

// ── Demo ──────────────────────────────────────────────────────
addEvent(events, "Classical Concert", "Music", 30);

filterEventsByCategory(events, "Music", (musicEvents) => {
  console.log("\nMusic Events:");
  musicEvents.forEach(e => console.log(`  - ${e.name} (${e.seats} seats)`));
});

const musicTracker = createCategoryTracker("Music");
musicTracker.register();  // 1
musicTracker.register();  // 2
console.log("Total:", musicTracker.getTotal());
