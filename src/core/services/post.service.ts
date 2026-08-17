import type { Post } from "../domain/post.ts";

export default interface PostService {
  create({
    title,
    description,
    user_id,
  }: Pick<Post, "title" | "description" | "user_id">): void;
}
