import type AuthService from "../../core/services/auth.service.ts";

export class DeleteUseCase {
  #authService: AuthService;
  constructor(authService: AuthService) {
    if (authService) {
      this.#authService = authService;
    } else {
      throw new Error("Serrr");
    }
  }
  execute(id: string) {
    return this.#authService.delete(id);
  }
}
