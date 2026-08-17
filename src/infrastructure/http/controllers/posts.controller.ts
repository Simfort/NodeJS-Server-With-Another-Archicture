import type { Request, Response } from "express";
import PostRepository from "../../repositories/post.repository.ts";
import { CreatePostUseCase } from "../../../application/post/createPost.use-case.ts";
import AuthRepository from "../../repositories/auth.repository.ts";
import { AuthUseCase } from "../../../application/auth/auth.use-case.ts";
import db from "../../db/db.ts";

const postService = new PostRepository();
const authService = new AuthRepository();
const authUseCase = new AuthUseCase(authService);
const createUseCase = new CreatePostUseCase(postService);

export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, description } = await req.body;
    const sessionToken = req.cookies["session-token"];
    if (!sessionToken) return res.status(404).json({ error: "Not authorized" });
    const row = authUseCase.execute(sessionToken);
    if (!row?.username) {
      return res.status(404).json({ error: "Not authorized" });
    }
    createUseCase.execute({ title, description, user_id: row.id });
    return res.status(200).json({ message: "Post success created" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
export const getPost = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(404).json("Id is not defined");
    const row = db
      .prepare(
        `--sql
      SELECT p.title,p.description,p.created_at,u.username as author,u.email FROM posts as p
      JOIN users as u
      ON u.id = p.user_id
      WHERE p.id = ?
      `,
      )
      .get(id);
    return res.status(200).json({ data: row });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
export const deletePost = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(404).json("Id is not defined");
    const row = db
      .prepare(
        `--sql
      DELETE FROM posts 
      WHERE id = ?
      `,
      )
      .run(id);
    if (!row.lastInsertRowid)
      return res.status(404).json({ error: "Post is not found" });
    return res.status(200).json({ message: "Success deleted post" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
