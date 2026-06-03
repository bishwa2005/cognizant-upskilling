const events = [
  { name:"Music Night",    category:"Music",   seats:10, date:"2025-09-10" },
  { name:"React Workshop", category:"Tech",    seats:5,  date:"2025-09-20" },
  { name:"Yoga Session",   category:"Wellness",seats:0,  date:"2025-10-01" },
];

// ── Destructuring + default parameters ───────────────────────
function displayEvent({ name, category, seats, date }, label = "Event") {
  console.log(`[${label}] ${name} | ${category} | ${seats} seats | ${date}`);
}

events.forEach(e => displayEvent(e));

// ── Spread operator — clone before filtering ──────────────────
const cloned = [...events];
const availableEvents = cloned.filter(e => e.seats > 0);
console.log("\nAvailable Events:");
availableEvents.forEach(e => displayEvent(e, "Available"));

// ── Arrow functions ───────────────────────────────────────────
const formatCard = ({ name, category }) => `${category}: ${name}`;
const cards = events.map(formatCard);
console.log("\nCards:", cards);

// ── Optional chaining & nullish coalescing ────────────────────
const getLocation = (event) => event?.location ?? "Location TBD";
console.log(getLocation(events[0]));  // "Location TBD"

// ── Rest parameters ───────────────────────────────────────────
function createEvent(name, category, ...tags) {
  return { name, category, tags };
}
const newEvent = createEvent("Art Walk", "Art", "outdoor", "free", "family");
console.log("New event tags:", newEvent.tags);

// ── Object shorthand & computed properties ────────────────────
const field = "location";
const musicFest = {
  name: "Music Fest",
  category: "Music",
  [field]: "City Park",   // computed property
};
console.log(musicFest);
