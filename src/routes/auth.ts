import express, {
  Router,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { v4 as uuidv4, v4 } from "uuid";
import { body, validationResult } from "express-validator";
import bcrypt from "bcrypt";
const message = "invalid credentials";
const SALT = bcrypt.genSaltSync(10);
const router = Router();

const customers: {
  name: string;
  surname: string;
  email: string;
  id: string;
  password: string;
}[] = [];

router.post(
  "/signup",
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
    .withMessage("surname must not be special chars")
    .trim(),
  body("email").isEmail().trim().withMessage("email is not valid"),
  body("password").isStrongPassword().withMessage("password must be strong"),
  (req: Request, res: Response) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
      res.status(400).json({ message: result.array() });
      return;
    }
    const existCustomer = customers.some(
      (item) => item.email === req.body.email
    );
    if (existCustomer) {
      res.status(409).json({
        message: "user already exist with this email:" + req.body.email,
      });
      return;
    }
    const customer = {
      id: uuidv4(),
      name: req.body.name,
      surname: req.body.surname,
      email: req.body.email,
      password: bcrypt.hashSync(req.body.password, SALT),
    };
    console.log(customer);
    customers.push(customer);

    res.status(201).json({
      id: customer.id,
      name: customer.name,
      surname: customer.surname,
      email: customer.email,
    });
  }
);

router.post(
  "/login",
  body("email").isEmail().trim().withMessage("email is not valid"),
  body("password").isStrongPassword().withMessage("password must be strong"),
  (req: Request, res: Response) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
      if (
        result.array().some((item) => item.msg === "password must be strong")
      ) {
        res.status(401).json({ message: message });
        return;
      }
      res.status(400).json({ message: result.array() });
      return;
    }

    const customer = customers.find((item) => item.email === req.body.email);
    if (!customer) {
      res.status(401).json({ message: message });
      return;
    }
    const isValidPassword = bcrypt.compareSync(
      req.body.password,
      customer.password
    );
    if (!isValidPassword) {
      res.status(401).json({ message: message });
      return;
    }
    res.json({ message: "is valid password" });
  }
);

export default router;
