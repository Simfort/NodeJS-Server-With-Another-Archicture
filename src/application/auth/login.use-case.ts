import type { User } from "../../core/domain/user.ts";
import type AuthService from "../../core/services/auth.service.ts";

export class LoginUseCase {
  #authService: AuthService;
  constructor(authService: AuthService) {
    if (authService) {
      this.#authService = authService;
    } else {
      throw new Error("Serrr");
    }
  }
  async execute(data: Pick<User, "email" | "password">) {
    return this.#authService.login(data);
  }
}
