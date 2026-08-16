import { readdir } from "node:fs/promises";
import type { Plugin } from "./plugin-types.ts";
import { join } from "node:path";

export default class PluginLoader {
  #plugins: Plugin[] = [];

  async loadPlugin(dirname: string) {
    const fileDir = await readdir(dirname);
    for (const file of fileDir) {
      const module = await import(join(dirname, file, "index.ts"));
      if (module.default && this.#isValidPlugin(module.default)) {
        this.#plugins.push(module.default);
      }
    }
  }
  #isValidPlugin(plugin: Plugin): plugin is Plugin {
    return (
      plugin &&
      typeof plugin.dispose === "function" &&
      typeof plugin.name === "string" &&
      typeof plugin.getRouter === "function" &&
      typeof plugin.version === "string" &&
      typeof plugin.initialize === "function"
    );
  }
  get plugins() {
    return this.#plugins;
  }
}
