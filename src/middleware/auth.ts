import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";

export const isUserOrAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // user && admin
  // apiKey = pippo
  // apiKey = caio
  if (req.headers.apikey !== "pippo" && req.headers.apikey !== "caio") {
    res.status(401).json({ message: "invalid token" });
    return;
  }
  next();
};

export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  // admin
  if (req.headers.apikey !== "caio") {
    res.status(401).json({ message: "invalid token" });
    return;
  }
  next();
};
