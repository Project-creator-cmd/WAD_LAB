const http = require("http");
const os = require("os");
const path = require("path");
const EventEmitter = require("events");

// Event system
const event = new EventEmitter();

event.on("requestEvent", () => {
    console.log("📢 Event Triggered: Server was accessed");
});

// Create HTTP server
const server = http.createServer((req, res) => {

    // Trigger event
    event.emit("requestEvent");

    // OS info
    const systemInfo = {
        osType: os.type(),
        platform: os.platform(),
        architecture: os.arch(),
        cpuCores: os.cpus().length,
        freeMemory: os.freemem(),
    };

    // Path demo
    const filePath = path.join(__dirname, "app.js");

    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify({
        message: "Combined Node.js Project Running 🚀",
        systemInfo: systemInfo,
        samplePath: filePath
    }, null, 2));
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});