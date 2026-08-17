import type AuthService from "../../core/services/auth.service.ts";

export class AuthUseCase {
  #authService: AuthService;
  constructor(authService: AuthService) {
    if (authService) {
      this.#authService = authService;
    } else {
      throw new Error("Serrr");
    }
  }
  execute(token: string) {
    return this.#authService.checkAuth(token);
  }
}
