import { Router } from "express";
import {
  auth,
  deleteUser,
  login,
  logout,
  signup,
} from "../controllers/auth.controller.ts";

export const authRouter = Router();

authRouter.get("/", auth);
authRouter.post("/signup", signup);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.delete("/", deleteUser);
