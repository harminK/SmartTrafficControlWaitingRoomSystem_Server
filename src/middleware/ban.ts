import type { Request, Response, NextFunction } from "express";
import { FAILURE, REDIS } from "../utils/helper/index.js";
import HTTP from "../constants/httpStatusCode.js";
import Messages from "../constants/messageConstants.js";

/**
 * Check if IP is banned
 */
export const banCheck = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void | Response> => {
  try {
    const ip = req.ip;

    const banned = await REDIS.get(`ban:${ip}`);

    if (banned) {
      return FAILURE(
        res,
        Messages.ban.ipBanned,
        {
          status: "BLOCK",
        },
        HTTP.FORBIDDEN,
      );
    }

    next();
  } catch (err) {
    next(err);
  }
};
