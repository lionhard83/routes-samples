import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { isUserOrAdmin } from "./middleware/auth.js";
import usersRouter from "./routes/users.js";
import todosRouter from "./routes/todos.js";
import authRouter from "./routes/auth.js";
export const app = express();
import mongoose from "mongoose";
import { Cat } from "./schemas/Cat.js";

app.use(express.json());

app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(req.method);
  console.log(req.url);
  next();
});

app.get("/", isUserOrAdmin, (req: Request, res: Response) => {
  res.json({ message: "server is running" });
});

app.post("/cats", async (req: Request, res: Response) => {
  const catName = req.body.name;
  const cat = new Cat({ name: catName });
  await cat.save();
  res.json({ cat });
});

app.use("/auth", authRouter);
app.use("/users", usersRouter);
app.use("/todos", todosRouter);

app.use((req: Request, res: Response) => {
  res.status(404).json({ message: "api not found" });
});

app.listen(3000, async () => {
  console.log("Server is running");
  await mongoose.connect("mongodb://127.0.0.1:27017/test32");
  console.log("database connected");
});
