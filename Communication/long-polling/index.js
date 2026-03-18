import express from "express";
import path from "path";
import { fileURLToPath } from "url";

// ✅ Needed for ESModules to simulate __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ✅ The data that the server returns
let data = "Initial Data";

// ✅ Stores responses of clients waiting for updates
//    (This is what makes long polling work)
const waitingClients = [];

// ✅ Serve HTML client
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// ✅ Long Polling endpoint
app.get("/getData", (req, res) => {
  /**
   * Client sends lastData as query param:
   *  /getData?lastData=Initial Data
   *
   * If server data has changed → respond immediately
   * If data hasn't changed → keep request open and wait
   */

  // ✅ If new data is available
  if (data !== req.query.lastData) {
    // Send updated data immediately
    res.json({ data });
  } else {
    // ✅ No new data → keep connection open
    // Add this client's response to the waiting list
    waitingClients.push(res);

    /**
     * IMPORTANT:
     * We do NOT send a response here.
     * These responses stay pending until updateData()
     * sends back updated data.
     */
  }
});

// ✅ Simulate updating data (should be POST/PUT in real apps)
app.get("/updateData", (req, res) => {
  /**
   * When server receives new data,
   * we update `data` variable and notify all clients
   * who are currently long-polling.
   */
  data = req.query.data;

  // ✅ Notify all waiting clients
  while (waitingClients.length > 0) {
    const client = waitingClients.pop();
    client.json({ data }); // send updated data
  }

  // ✅ Respond to update caller
  res.send({ success: "Data updated successfully" });
});

const port = process.env.PORT || 5011;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
