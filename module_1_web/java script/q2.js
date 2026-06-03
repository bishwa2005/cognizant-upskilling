// Constants for values that should not change
const eventName = "Community Music Festival";
const eventDate = "2025-08-15";

// Variable for seats (changes when someone registers)
let availableSeats = 50;

// Template literal to display event info
const eventInfo = `Event: ${eventName} | Date: ${eventDate} | Seats: ${availableSeats}`;
console.log(eventInfo);

// Increment seats (someone cancels)
availableSeats++;
console.log("After cancellation, seats:", availableSeats);

// Decrement seats (someone registers)
availableSeats--;
console.log("After registration, seats:", availableSeats);

// Practical registration function
function registerForEvent() {
  if (availableSeats > 0) {
    availableSeats--;
    console.log(`Registered! Remaining seats: ${availableSeats}`);
  } else {
    console.log("Sorry, no seats available.");
  }
}

registerForEvent();
