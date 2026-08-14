import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { User } from "./types.ts";
import { randomUUID } from "node:crypto";
import db from "../../shared/db.ts";
import AuthError from "../../shared/errors/AuthError.ts";
import { SECRET_TOKEN } from "../../shared/constants/variables.ts";

export default class AuthService {
  static async login({
    email,
    password,
  }: Pick<User, "password" | "email">): Promise<string> {
    const row = db
      .prepare(
        `--sql
      SELECT username,email,password FROM users
      WHERE email = ? 
      `,
      )
      .get(email) as User;

    const isCompared = await bcrypt.compare(password, row.password);

    if (isCompared) {
      const JWTToken = jwt.sign(
        { username: row.username, email },
        SECRET_TOKEN,
      );
      return JWTToken;
    } else {
      throw new AuthError("Login is failed");
    }
  }

  static async signup({
    username,
    email,
    password,
  }: Pick<User, "password" | "email" | "username">): Promise<string> {
    const hashPassword = await bcrypt.hash(password, 10);
    const idUser = randomUUID();
    db.prepare(
      `--sql
        INSERT INTO users (id,username,password,email)
        VALUES(?,?,?,?) `,
    ).run(idUser, username, hashPassword, email);

    const JWTToken = jwt.sign({ id: idUser, username, email }, SECRET_TOKEN);
    return JWTToken;
  }

  static checkAuth(token: string): Pick<User, "username" | "id"> {
    const data = jwt.verify(token, SECRET_TOKEN) as Pick<
      User,
      "username" | "email"
    >;
    const row = db
      .prepare(
        `--sql
            SELECT id,username FROM users
            WHERE email = ? AND username = ?
          `,
      )
      .get(data.email, data.username) as Pick<User, "username" | "id">;

    return row;
  }
}
