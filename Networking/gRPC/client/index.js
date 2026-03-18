import express from "express";
import bodyParser from "body-parser";

import client from "./client.js";

const app = express();
app.use(bodyParser.json()); // to parse json body

const PORT = 3000;

//TODO : To expose rest call which internally calls gRPC server functions using grpc client

app.get("/", (req, res) => {
  client.getAll({}, (err, response) => {
    if (err) {
      res.status(500).send({ error: err.message });
    } else {
      res.send(response.customers);
    }
  });
});

app.post("/create", (req, res) => {
  let newCustomer = req.body;
  client.insert(newCustomer, (err, response) => {
    if (err) {
      res.status(500).send({ error: err.message });
    } else {
      res.send({ message: "Customer created successfully" });
    }
  });
});

app.post("/update", (req, res) => {
  let updatedCustomer = req.body;
  client.update(updatedCustomer, (err, response) => {
    if (err) {
      res.status(500).send({ error: err.message });
    } else {
      res.send({ message: "Customer updated successfully" });
    }
  });
});

app.post("/remove", (req, res) => {
  //you can get in params as well /remove:id
  let customerId = req.body.id;
  client.remove({ id: customerId }, (err, response) => {
    if (err) {
      res.status(500).send({ error: err.message });
    } else {
      res.send({ message: "Customer removed successfully" });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
