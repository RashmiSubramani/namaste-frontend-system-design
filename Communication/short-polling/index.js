import express from "express";
import path from "path";
import { fileURLToPath } from "url";

// ✅ Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ✅ This counter simulates new data on the server
let counter = 0;

// ✅ Serve the HTML file to the client
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

/**
 * ✅ SHORT POLLING ENDPOINT
 * Every time the client hits /poll:
 * - The server increments the counter
 * - Sends the latest counter value as response
 *
 * There is NO waiting or holding the connection,
 * unlike long polling.
 */
app.get("/poll", (req, res) => {
  counter++; // simulate new change in data
  res.json({ message: "New data", counter }); // send latest value
});

// ✅ Start the server
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
