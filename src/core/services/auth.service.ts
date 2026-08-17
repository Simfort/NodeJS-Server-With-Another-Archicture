import type { User } from "../domain/user.ts";

export default interface AuthService {
  login({ email, password }: Pick<User, "password" | "email">): Promise<string>;
  signup({
    username,
    email,
    password,
  }: Pick<User, "password" | "email" | "username">): Promise<string>;

  checkAuth(token: string): Pick<User, "username" | "id">;
  delete(id: string): void;
}
