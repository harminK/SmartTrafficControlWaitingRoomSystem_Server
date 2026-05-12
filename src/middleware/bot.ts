import type { Request, Response, NextFunction } from "express";
import { FAILURE, REDIS } from "../utils/helper/index.js";
import { Message } from "../languages/englishMessages.js";
import HTTP from "../constants/httpStatusCode.js";

/**
 * Detect bot behavior using request frequency
 */
export const botDetection = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void | Response> => {
  try {
    const ip = req.ip;
    const key = `hits:${ip}`;

    /**
     * Increment request count
     */
    const count = await REDIS.incr(key);

    /**
     * Set expiry for counter (5 sec window)
     */
    if (count === 1) {
      await REDIS.expire(key, 5);
    }

    /**
     * If too many hits → ban
     */
    if (count > 10) {
      await REDIS.set(`ban:${ip}`, "true", { ex: 300 }); // 5 min ban

      return FAILURE(
        res,
        Message.ban.botDetected,
        {
          status: "BLOCK",
        },
        HTTP.TOO_MANY_REQUESTS,
      );
    }

    next();
  } catch (err) {
    next(err);
  }
};
