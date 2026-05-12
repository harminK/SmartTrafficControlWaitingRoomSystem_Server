import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { router as entryRouter } from "./entry.routes.js";
import { router as queueStatusRouter } from "./queueStatus.route.js";

/**
 * Create Router with strict options
 */
const _Router: Router = Router({
  strict: true,
  mergeParams: true,
  caseSensitive: true,
});

/**
 * Global Middleware
 * Adds headers to every response
 */
_Router.use((req: Request, res: Response, next: NextFunction): void => {
  res.setHeader("Api-Version", "v1");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  next();
});

/**
 * Health Check Endpoint
 * GET /v1/health-check
 */
_Router.get("/health-check", (req: Request, res: Response): Response => {
  return res.status(200).json({
    healthy: true,
    version: "v1",
  });
});

_Router.use("/entry", entryRouter);
_Router.use("/queue", queueStatusRouter);

export default _Router;
