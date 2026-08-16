import { Router } from "express";
import { createPost, deletePost, getPost } from "./controller.ts";

export const postRouter = Router();

postRouter.post("/", createPost);
postRouter.get("/:id", getPost);
postRouter.delete("/:id", deletePost);
