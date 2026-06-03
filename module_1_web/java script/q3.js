const events = [
  { name: "Music Night", date: "2025-09-10", seats: 20, past: false },
  { name: "Old Art Show", date: "2024-01-01", seats: 0,  past: true  },
  { name: "Food Festival", date: "2025-10-05", seats: 5, past: false },
  { name: "Full Workshop", date: "2025-11-01", seats: 0, past: false },
];

// if-else to filter and display only valid events
events.forEach(event => {
  if (!event.past && event.seats > 0) {
    console.log(`✔ Showing event: ${event.name} (${event.seats} seats left)`);
  } else if (event.past) {
    console.log(`✘ Hidden (past): ${event.name}`);
  } else {
    console.log(`✘ Hidden (full): ${event.name}`);
  }
});

// try-catch for registration logic
function registerUser(event, userName) {
  try {
    if (!userName || userName.trim() === "") {
      throw new Error("User name cannot be empty.");
    }
    if (event.past) {
      throw new Error(`Cannot register: "${event.name}" is a past event.`);
    }
    if (event.seats <= 0) {
      throw new Error(`Cannot register: "${event.name}" is fully booked.`);
    }
    event.seats--;
    console.log(`${userName} registered for ${event.name}. Seats left: ${event.seats}`);
  } catch (error) {
    console.error("Registration Error:", error.message);
  }
}

registerUser(events[0], "Ravi");   // Success
registerUser(events[1], "Priya");  // Error: past event
registerUser(events[3], "Ankit");  // Error: full
registerUser(events[2], "");       // Error: empty name
