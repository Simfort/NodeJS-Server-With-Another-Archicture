import { randomUUID } from "node:crypto";

import type { Post } from "../../core/domain/post.ts";
import db from "../db/db.ts";
import type PostService from "../../core/services/post.service.ts";

export default class PostRepository implements PostService {
  create({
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
