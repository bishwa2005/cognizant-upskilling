// ── Class-based approach (modern JS) ─────────────────────────
class Event {
  constructor(name, date, category, totalSeats) {
    this.name = name;
    this.date = date;
    this.category = category;
    this.totalSeats = totalSeats;
    this.registeredSeats = 0;
  }
}

// Adding method on the prototype
Event.prototype.checkAvailability = function () {
  const remaining = this.totalSeats - this.registeredSeats;
  if (remaining > 0) {
    return `"${this.name}" has ${remaining} seat(s) available.`;
  }
  return `"${this.name}" is fully booked.`;
};

Event.prototype.register = function (userName) {
  if (this.totalSeats - this.registeredSeats > 0) {
    this.registeredSeats++;
    return `${userName} successfully registered for "${this.name}".`;
  }
  return `Registration failed: "${this.name}" is full.`;
};

// ── Create event instances ────────────────────────────────────
const event1 = new Event("Music Night", "2025-09-10", "Music", 2);
const event2 = new Event("Yoga Session", "2025-09-15", "Wellness", 30);

// check availability
console.log(event1.checkAvailability());

// register users
console.log(event1.register("Ravi"));
console.log(event1.register("Priya"));
console.log(event1.register("Ankit"));  // should fail
console.log(event1.checkAvailability());

// ── Object.entries() ─────────────────────────────────────────
console.log("\nEvent2 properties:");
Object.entries(event2).forEach(([key, value]) => {
  console.log(`  ${key}: ${value}`);
});
