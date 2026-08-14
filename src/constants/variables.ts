import { config } from "dotenv";
import ENVError from "../errors/ENVError.ts";
config();
export const PORT = process.env.PORT || 3000;
export let SECRET_TOKEN: string;

if (process.env.SECRET_TOKEN) {
  SECRET_TOKEN = process.env.SECRET_TOKEN;
} else {
  throw new ENVError("SECRET_TOKEN is undefined");
}

export const EMAIL_EXIST_ERROR_MESSAGE =
  "UNIQUE constraint failed: users.email";

export const NODE_ENV = process.env.NODE_ENV || "development";

export const COOKIE_OPTION_SESSION = {
  httpOnly: true,
  maxAge: 1000 * 60 * 60 * 24 * 7,
  secure: NODE_ENV === "production" ? true : false,
  sameSite: "lax",
} as const;

export const JWT_ERROR_MESSAGE = "jwt malformed";
