import express, {
  Router,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { v4 as uuidv4 } from "uuid";
import { isAdmin, isUserOrAdmin } from "../middleware/auth.js";
import {
  query,
  body,
  param,
  header,
  validationResult,
} from "express-validator";
// req.params
// req.body
// req.query
// req.headers

const router = Router();

type User = {
  name: string;
  surname: string;
  id: string;
};

const users: User[] = [
  {
    id: uuidv4(),
    name: "Carlo",
    surname: "Leonardi",
  },
  {
    id: uuidv4(),
    name: "Mario",
    surname: "Leonardi",
  },
  {
    id: uuidv4(),
    name: "Giacomo",
    surname: "Leopardi",
  },
  {
    id: uuidv4(),
    name: "Gianni",
    surname: "Celeste",
  },
  {
    id: uuidv4(),
    name: "Gigi",
    surname: "Finizio",
  },
  {
    id: uuidv4(),
    name: "Nino",
    surname: "D'Angelo",
  },
];

// -> /users -> GET -> callback -> callbacl -> callbacl
router.get("/", isUserOrAdmin, (req: Request, res: Response) => {
  if (req.query.search) {
    // search === "ca"
    const search = String(req.query.search).toLowerCase();
    const usersFiltered = users.filter(
      (item) =>
        item.name.toLowerCase().includes(search) ||
        item.surname.toLowerCase().includes(search)
    );
    res.json(usersFiltered);
    return;
  }
  res.json(users);
});

router.get("/:id", isUserOrAdmin, (req: Request, res: Response) => {
  const user = users.find((item) => item.id === req.params.id);
  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }
  res.json(user);
});

// router.(VERB)("/routta", callback1, callback2, callback3)

router.put(
  "/:id",
  isAdmin,
  body("name")
    .notEmpty()
    .withMessage("name is required")
    .isLength({ min: 2, max: 20 })
    .withMessage("name has been min 2 chars and max 20 chars")
    .matches(/^[A-Za-zÀ-ÖØ-öø-ÿ0-9 ']+$/)
    .withMessage("name must not be special chars")
    .trim(),
  body("surname")
    .notEmpty()
    .withMessage("surname is required")
    .isLength({ min: 2, max: 20 })
    .withMessage("surname has been min 2 chars and max 20 chars")
    .matches(/^[A-Za-zÀ-ÖØ-öø-ÿ0-9 ']+$/)
    .withMessage("name must not be special chars")
    .trim(),
  (req: Request, res: Response) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
      res.status(400).json({ message: result.array() });
      return;
    }

    const user = users.find((item) => item.id === req.params.id);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    user.name = req.body.name;
    user.surname = req.body.surname;
    res.json({ user: user });
  }
);

router.delete("/:id", isAdmin, ({ params: { id } }: Request, res: Response) => {
  const index = users.findIndex(({ id: idInUsers }) => idInUsers === id);
  if (index === -1) {
    res.status(404).json({ message: "User not found" });
    return;
  }
  users.splice(index, 1);
  res.json({ message: "User deleted" });
});

router.post(
  "/",
  isAdmin,
  ({ body: { name, surname } }: Request, res: Response, next: NextFunction) => {
    if (!name || !surname) {
      // res.status(400).json({ message: "name and surname are required" });
      // return;
      next(new Error("missing name or surname"));
      return;
    }
    const user = {
      id: uuidv4(),
      name,
      surname,
    };
    users.push(user);
    res.status(201).json({ message: "user added" });
  }
);

export default router;
