let events = [
  { name: "Music Night",    category: "Music",    seats: 10 },
  { name: "Jazz Jam",       category: "Music",    seats: 5  },
  { name: "React Workshop", category: "Tech",     seats: 20 },
  { name: "Baking Class",   category: "Workshop", seats: 8  },
];

// ── push() — Add a new event ──────────────────────────────────
events.push({ name: "Photography Walk", category: "Art", seats: 15 });
console.log("After push:", events.length, "events");

// ── filter() — Show only Music events ────────────────────────
const musicEvents = events.filter(e => e.category === "Music");
console.log("\nMusic Events:");
musicEvents.forEach(e => console.log("  -", e.name));

// ── map() — Format display cards ─────────────────────────────
const displayCards = events.map(e => `${e.category} on ${e.name}`);
console.log("\nDisplay Cards:");
displayCards.forEach(card => console.log(" •", card));

// ── find() — Get a specific event ────────────────────────────
const bakingEvent = events.find(e => e.name.includes("Baking"));
console.log("\nFound:", bakingEvent?.name);

// ── splice() — Remove an event by name ───────────────────────
const removeIndex = events.findIndex(e => e.name === "Jazz Jam");
if (removeIndex !== -1) events.splice(removeIndex, 1);
console.log("\nAfter removing Jazz Jam:", events.map(e => e.name));

// ── sort() — Sort by available seats (ascending) ─────────────
const sorted = [...events].sort((a, b) => a.seats - b.seats);
console.log("\nSorted by seats:");
sorted.forEach(e => console.log(`  ${e.name}: ${e.seats} seats`));

