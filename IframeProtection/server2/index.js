import express from "express";
import path from "path";

const app = express();
const __dirname = path.resolve(); // Needed in ES modules

// Serve static files (optional)
app.use(express.static("public"));

app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", "frame-ancestors 'none'");

  res.cookie("sessionID", "12345", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
  });
  next();
});

// Define your routes
app.get("/iframe-website1", (req, res) => {
  res.sendFile(
    path.join(__dirname, "server2", "public", "iframe-website1.html")
  );
});

app.get("/iframe-website2", (req, res) => {
  res.sendFile(
    path.join(__dirname, "server2", "public", "iframe-website2.html")
  );
});

const port = process.env.PORT || 5011;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
