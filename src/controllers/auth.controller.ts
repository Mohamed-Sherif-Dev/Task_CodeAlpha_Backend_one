import { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await authService.registerUser(
      req.body.name,
      req.body.email,
      req.body.password
    );

    res.status(201).json(data);
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const data = await authService.loginUser(
      req.body.email,
      req.body.password
    );

    res.json(data);
  } catch (error) {
    next(error);
  }
};