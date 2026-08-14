import { Router } from "express";
import {
  createPost,
  deletePost,
  getPost,
} from "../controllers/posts.controller.ts";

export const postRouter = Router();

postRouter.post("/", createPost);
postRouter.get("/:id", getPost);
postRouter.delete("/:id", deletePost);
