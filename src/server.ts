import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { PORT } from "./constants/variables.ts";
import PluginLoader from "./core/plugin-loader.ts";
import { join } from "node:path";

const app = express();
const loader = new PluginLoader();

async function startServer() {
  app.use(cors());
  app.use(cookieParser());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  const pluginsDir = join(import.meta.dirname, "plugins");
  await loader.loadPlugin(pluginsDir);
  const plugins = loader.plugins;

  for (const plugin of plugins) {
    await plugin.initialize();
    const router = plugin.getRouter();
    app.use(router);
  }

  app.listen(PORT, () => {
    console.log("http://localhost:3000");
  });
}
startServer().catch(console.error);
