import express, {
  Router,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { v4 as uuidv4, v4 } from "uuid";
import { isAdmin, isUserOrAdmin } from "../middleware/auth.js";
const router = Router();

const todos = [
  {
    id: uuidv4(),
    description: "studing express",
    completed: false,
  },
  {
    id: uuidv4(),
    description: "studing middlware",
    completed: false,
  },
  {
    id: uuidv4(),
    description: "studing dispatcher",
    completed: false,
  },
  {
    id: uuidv4(),
    description: "studing routing",
    completed: false,
  },
];

// get /
// patch /:id

router.get("/", isUserOrAdmin, (req: Request, res: Response) => {
  // completed = 'true'
  if (req.query.completed) {
    const todosFiltered = todos.filter(
      (item) => req.query.completed === (item.completed ? "true" : "false")
    );
    res.json(todosFiltered);
    return;
  }
  res.json(todos);
});

router.patch("/:id", isAdmin, (req: Request, res: Response) => {
  if (req.body.completed === undefined) {
    res.status(400).json({ message: "Missing completed value" });
    return;
  } else if (typeof req.body.completed !== "boolean") {
    res.status(400).json({ message: "completed value is not a boolean" });
    return;
  }
  const todo = todos.find((item) => item.id === req.params.id);
  if (todo === undefined) {
    res.status(404).json({ message: "invalid id" });
    return;
  }
  todo.completed = req.body.completed;
  res.json(todo);
});

export default router;
