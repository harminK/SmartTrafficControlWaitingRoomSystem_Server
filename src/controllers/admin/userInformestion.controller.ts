import type { Request, Response, NextFunction } from "express";
import { REDIS, SUCCESS } from "../../utils/helper/index.js";
import { getSystemLoad } from "../../services/load.service.js";
import HTTP from "../../constants/httpStatusCode.js";
import { Message } from "../../languages/englishMessages.js";

const getStats = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void | Response> => {
  try {
    const queue = await REDIS.lrange<string[]>("queue", 0, -1);
    const blockedKeys = await REDIS.keys("ban:*");

    // Optional: track total requests in Redis
    const totalRequests =
      (await REDIS.get<number>("metrics:totalRequests")) || 0;

    const serverLoad = await getSystemLoad();

    // Extract user IDs from ban keys (format: "ban:userId")
    const blockedUsers = blockedKeys.map((key) => key.replace("ban:", ""));

    return SUCCESS(
      res,
      "",
      {
        totalRequests,
        queueSize: queue.length,
        queue,
        blockedUsers,
        blockedUsersCount: blockedKeys.length,
        serverLoad,
      },
      HTTP.SUCCESS,
    );
  } catch (err) {
    return next(err);
  }
};

/**
 * GET LOGS
 */
const getLogs = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> => {
  try {
    const logs = await REDIS.lrange<string>("logs", 0, 20);

    const parsedLogs = logs.map((log) => {
      try {
        return JSON.parse(log);
      } catch {
        return log;
      }
    });

    return SUCCESS(res, "", parsedLogs, HTTP.SUCCESS);
  } catch (err) {
    return next(err);
  }
};

/**
 * CLEAR QUEUE
 */
const clearQueue = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> => {
  try {
    await REDIS.del("queue");

    return SUCCESS(res, Message.queue.cleared, {}, HTTP.SUCCESS);
  } catch (err) {
    return next(err);
  }
};

/**
 * UNBAN ALL USERS
 */
const unbanAll = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> => {
  try {
    const keys = await REDIS.keys("ban:*");

    if (keys.length > 0) {
      await REDIS.del(...keys);
    }

    return SUCCESS(res, Message.ban.unbanned, {}, HTTP.SUCCESS);
  } catch (err) {
    return next(err);
  }
};

export default { getStats, getLogs, clearQueue, unbanAll };
