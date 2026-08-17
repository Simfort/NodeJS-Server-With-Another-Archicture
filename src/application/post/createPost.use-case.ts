import type { Post } from "../../core/domain/post.ts";
import type PostService from "../../core/services/post.service.ts";

export class CreatePostUseCase {
  #authService: PostService;
  constructor(authService: PostService) {
    if (authService) {
      this.#authService = authService;
    } else {
      throw new Error("Serrr");
    }
  }
  execute(data: Omit<Post, "id">) {
    return this.#authService.create(data);
  }
}
