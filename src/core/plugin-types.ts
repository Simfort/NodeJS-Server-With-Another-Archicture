import type { IRouter } from "express";

export interface Plugin {
  name: string;
  version: string;
  initialize: () => Promise<void>;
  getRouter: () => IRouter;
  dispose: () => void;
}
