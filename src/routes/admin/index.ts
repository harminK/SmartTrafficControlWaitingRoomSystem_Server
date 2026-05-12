import {
  Router,
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { router as banRouter } from "./ban.routes.js";
import { router as userInformationRouter } from "./userInformation.routes.js";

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
_Router.get("/admin-health-check", (req: Request, res: Response): Response => {
  return res.status(200).json({
    healthy: true,
    version: "v1",
  });
});

_Router.use("/ban", banRouter);
_Router.use("/user", userInformationRouter);

export default _Router;
