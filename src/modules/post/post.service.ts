import db from "../../shared/db.ts";
import type { Post } from "./types.ts";
import { randomUUID } from "node:crypto";

export default class PostService {
  static create({
    title,
    description,
    user_id,
  }: Pick<Post, "title" | "description" | "user_id">) {
    db.prepare(
      `--sql
    INSERT INTO posts (id,title,description,user_id)
    VALUES(?,?,?,?)
    `,
    ).run(randomUUID(), title, description, user_id);
  }
}
