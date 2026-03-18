// Importing required modules
import express from "express";
import path, { join } from "path";
import { fileURLToPath } from "url";
import http from "http"; // ✅ Replaces require("node:http")
import { Server } from "socket.io"; // ✅ Replaces require("socket.io")

// ✅ Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ✅ Create an HTTP server and attach Express to it
const server = http.createServer(app);

// ✅ Create a new Socket.IO server and attach it to the HTTP server
const io = new Server(server);

// ✅ Route for serving the HTML file
app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "index.html"));
});

// ✅ Socket.IO connection handler — this runs when a user connects
io.on("connection", (socket) => {
  console.log("Connection established");

  // Listen for "chat message" events coming from the client
  socket.on("chat message", (msg) => {
    console.log("received message", msg);

    // Broadcast the message to ALL connected clients (including sender)
    io.emit("chat message", msg);
  });

  // When a user disconnects (closing tab, network issue, etc.)
  socket.on("disconnect", () => {
    console.log("User disconnected!");
  });
});

// ✅ Start the HTTP + WebSocket server
server.listen(3000, () => {
  console.log("server running at http://localhost:3000");
});
