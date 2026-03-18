import express from "express";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json()); // to parse json body

const PORT = 3000;

//configure route
app.all("/", (req, res) => {
  //   console.log("Request", req);
  //   console.log("Response", res);
  res.send("Hello from Express Server");
});

const todos = [
  { id: 1, task: "Learn JavaScript", completed: false },
  { id: 2, task: "Learn Express", completed: false },
  { id: 3, task: "Build REST API", completed: true },
];

//READ
app.get("/todos", (req, res) => {
  res.json(todos); // respond as json
});

//CREATE
app.post("/todos", (req, res) => {
  //code to create a new todo
  const newTodo = req.body; // new data will come from FE's body
  todos.push(newTodo);
  res.status(201).send({
    message: "New todo created successfully",
  });
});

//UPDATE
app.put("/todos/:id", (req, res) => {
  const newTodo = req.body;
  const todoId = parseInt(req.params.id);
  const todoIndex = todos.findIndex((todo) => todo.id === todoId);
  if (todoIndex !== -1) {
    todos[todoIndex] = { id: todoId, ...newTodo };
    res.json({
      message: "Todo updated successfully",
    });
  } else {
    res.status(404).send({
      message: "Todo not found",
    });
  }
});

//DELETE
app.delete("/todos/:id", (req, res) => {
  const todoId = parseInt(req.params.id);
  const todoIndex = todos.findIndex((todo) => todo.id === todoId);
  if (todoIndex !== -1) {
    todos.splice(todoIndex, 1);
  }
  res.json({
    message: "Todo deleted successfully",
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
