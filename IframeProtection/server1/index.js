import express from "express";
import path from "path";

const app = express();
const __dirname = path.resolve(); // Needed in ES modules

// Serve static files (optional)
app.use(express.static("public"));

// Define your routes
app.get("/example1", (req, res) => {
  res.sendFile(path.join(__dirname, "server1/public", "example1.html"));
});

app.get("/example2", (req, res) => {
  res.sendFile(path.join(__dirname, "server1/public", "example2.html"));
});

app.get("/example3", (req, res) => {
  res.sendFile(path.join(__dirname, "server1/public", "example3.html"));
});

const port = process.env.PORT || 5010;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
