const EventEmitter = require("events");

const event = new EventEmitter();

// Create an event
event.on("greet", (name) => {
    console.log(`Hello ${name}, welcome to Node.js Events 🚀`);
});

// Trigger event
event.emit("greet", "Lohitha");

console.log("Event executed successfully");