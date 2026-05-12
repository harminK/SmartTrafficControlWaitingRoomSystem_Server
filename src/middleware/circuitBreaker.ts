import type { Request, Response, NextFunction } from "express";
import HTTP from "../constants/httpStatusCode.js";
import { FAILURE } from "../utils/helper/index.js";
import { Message } from "../languages/englishMessages.js";

let totalRequests = 0;
let failedRequests = 0;

/**
 * Circuit Breaker Middleware
 */
export const circuitBreaker = (
  req: Request,
  res: Response,
  next: NextFunction,
): void | Response => {
  /**
   * Calculate error rate
   */
  const errorRate =
    totalRequests === 0 ? 0 : (failedRequests / totalRequests) * 100;

  /**
   * If error rate too high → block system
   */
  if (errorRate > 50) {
    return FAILURE(res, Message.system.unavailable, HTTP.SERVICE_UNAVAILABLE);
  }

  totalRequests++;

  /**
   * Listen for response finish to track failure
   */
  res.on("finish", () => {
    if (res.statusCode >= 500) {
      failedRequests++;
    }
  });

  next();
};
