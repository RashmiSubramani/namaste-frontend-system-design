import express from "express";

const app = express();

const PORT = 3000;

//middleware
app.use((req, res, next) => {
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self';" +
      "script-src 'self' 'nonce-randomKey' 'unsafe-inline' http://unsecure.com;"
  );
  next();
});

app.use(express.static("public")); // To access static files from 'public' folder

app.get("/", (req, res) => {
  res.sendFile("/index.html");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
