import type { Request, Response } from "express";
import {
  COOKIE_OPTION_SESSION,
  EMAIL_EXIST_ERROR_MESSAGE,
  JWT_ERROR_MESSAGE,
} from "../../../shared/constants/variables.ts";
import AuthRepository from "../../repositories/auth.repository.ts";
import { AuthUseCase } from "../../../application/auth/auth.use-case.ts";
import { SignupUseCase } from "../../../application/auth/signup.use-case.ts";
import { LoginUseCase } from "../../../application/auth/login.use-case.ts";
import AuthError from "../../../shared/errors/AuthError.ts";
import { DeleteUseCase } from "../../../application/auth/delete.use-case.ts";

const authService = new AuthRepository();
const authUseCase = new AuthUseCase(authService);
const signupUseCase = new SignupUseCase(authService);
const loginUseCase = new LoginUseCase(authService);
const deleteUseCase = new DeleteUseCase(authService);

export const signup = async (req: Request, res: Response) => {
  try {
    const { username, password, email } = req.body;

    if (!username || !password || !email) {
      return res.status(404).json({ error: "Some field is empty" });
    }
    const JWTToken = await signupUseCase.execute({ username, password, email });
    res.cookie("session-token", JWTToken, COOKIE_OPTION_SESSION);

    return res.json({ message: "User success created!" });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === EMAIL_EXIST_ERROR_MESSAGE)
        return res.status(403).json({ error: "Email is occupied" });
    }
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { password, email } = req.body;

    if (!password || !email) {
      return res.status(404).json({ error: "Some field is empty" });
    }

    const JWTToken = await loginUseCase.execute({ password, email });
    res.cookie("session-token", JWTToken, COOKIE_OPTION_SESSION);
    return res.json({ message: "User success login!" });
  } catch (error) {
    if (error instanceof AuthError)
      return res.status(404).json({ error: "User is not login" });
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("session-token", COOKIE_OPTION_SESSION);
    return res.status(200).json({ error: "Success logout" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
export const auth = async (req: Request, res: Response) => {
  try {
    const sessionToken = req.cookies["session-token"];

    if (!sessionToken) return res.status(404).json({ error: "Not authorized" });
    const row = authUseCase.execute(sessionToken);
    if (row?.username) {
      return res.status(200).json("Success auth");
    } else {
      return res.status(404).json("Not authorized");
    }
  } catch (error) {
    console.log(error);
    if (error instanceof Error) {
      if (error.message === JWT_ERROR_MESSAGE)
        return res.status(404).json("Not authorized");
    }
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const sessionToken = req.cookies["session-token"];
    if (!sessionToken) return res.status(404).json({ error: "Not authorized" });

    const row = authUseCase.execute(sessionToken);
    if (row) {
      deleteUseCase.execute(row.id);
      res.clearCookie("session-token", COOKIE_OPTION_SESSION);
      return res.status(200).json({ error: "Success deleted" });
    }
    return res.status(404).json({ error: "Not authorized" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
