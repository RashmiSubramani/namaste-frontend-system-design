import express from "express";
import { join } from "path";
import { fileURLToPath } from "url";

// ✅ Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = join(__filename, "..");

const app = express();

// SSE Endpoint
app.get("/sse", (req, res) => {
  // Tell browser this is an SSE stream
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  // Send first message immediately
  res.write("data: Welcome to Server sent event\n\n");

  // Send message every 5 seconds
  const intervalId = setInterval(() => {
    res.write(`data: Server Time ${new Date().toLocaleString()}\n\n`);
  }, 5000);

  // Cleanup when client disconnects
  req.on("close", () => {
    clearInterval(intervalId);
  });
});

// Serve index.html
app.get("/", (req, res) => {
  res.sendFile(join(__dirname, "index.html"));
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
