const path = require("path");

console.log("===== PATH MODULE =====");

const filePath = "/users/lohitha/week-9/server.js";

console.log("Full Path:", filePath);
console.log("Directory Name:", path.dirname(filePath));
console.log("File Name:", path.basename(filePath));
console.log("Extension:", path.extname(filePath));

console.log("Joined Path:", path.join("week-9", "server.js"));