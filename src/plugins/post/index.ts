import { Router } from "express";
import type { Plugin } from "../../core/plugin-types.ts";
import { postRouter } from "./route.ts";

const router = Router();

router.use("/post", postRouter);

const postPlugin: Plugin = {
  name: "post-module",
  version: "1.0.0",
  async initialize() {
    console.log("Post plugin initializing...");
  },
  getRouter: () => router,

  dispose() {
    console.log("Post plugin disposed.");
  },
};
export default postPlugin;
