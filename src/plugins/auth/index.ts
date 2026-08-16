import { Router } from "express";
import type { Plugin } from "../../core/plugin-types.ts";
import { authRouter } from "./route.ts";

const router = Router();
router.use("/auth", authRouter); // Предполагаем, что контроллер возвращает роутер

const authPlugin: Plugin = {
  name: "auth-module",
  version: "1.0.0",

  async initialize() {
    console.log("Auth plugin initializing...");
  },
  getRouter: () => router,

  dispose() {
    console.log("Auth plugin disposed.");
  },
};

export default authPlugin;
