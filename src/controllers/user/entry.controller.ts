import type { NextFunction, Request, Response } from "express";
import HTTP from "../../constants/httpStatusCode.js";
import Message from "../../constants/messageConstants.js";
import { decideUser } from "../../services/decision.service.js";
import { getSystemLoad } from "../../services/load.service.js";
import { FAILURE, REDIS, SUCCESS } from "../../utils/helper/index.js";
import { warn } from "node:console";
import { s } from "@upstash/redis";

/**
 * ENTER THE QUEUE OR CHECK THE QUEUE STATUS
 */
const getEntries = async (
  req: Request<{}, {}, { userId: string }, {}>,
  res: Response,
  next: NextFunction,
): Promise<Response | void> => {
  try {
    const { userId } = req.body;
    const ip = req.ip;

    // IF THERE IS NO USER ID IN THE REQUEST BODY, RETURN AN ERROR RESPONSE
    if (!userId) {
      return FAILURE(res, Message.user.missingUserId, HTTP.BAD_REQUEST);
    }

    /**
     * BAN CHECK (IP based)
     */
    const banned = await REDIS.get<string>(`ban:${ip}`);
    if (banned) {
      return FAILURE(
        res,
        Message.ban.ipBanned,
        {
          status: "BLOCK",
        },
        HTTP.FORBIDDEN,
      );
    }

    // STORE USER ↔ IP (mapping) USE IN FUTURE
    // await REDIS.set(`user:${userId}:ip`, ip);

    /**
     * Get system load
     */
    const load = await getSystemLoad();

    /**
     * Decide action
     */
    const decision = decideUser(load);

    /**
     * Get current user +  GET THE ENTIRE QUEUE FROM REDIS
     */
    const currentUser = await REDIS.get<string>("currentUser");
    const queue = await REDIS.lrange<string>("queue", 0, -1);

    /**
     * Prevent duplicates
     */
    if (currentUser === userId) {
      return SUCCESS(
        res,
        Message.queue.alreadyInside,
        {
          status: "ALLOWED",
        },
        HTTP.SUCCESS,
      );
    }

    // CHECK IF THE USER ID IS ALREADY IN THE QUEUE AND RETURN AN ERROR RESPONSE IF IT IS
    if (queue.includes(userId)) {
      return FAILURE(
        res,
        Message.queue.alreadyInQueue,
        {
          status: "QUEUED",
        },
        HTTP.BAD_REQUEST,
      );
    }

    // CHECK THE LENGTH OF THE QUEUE
    if (decision === "ALLOW" && !currentUser) {
      REDIS.set("currentUser", userId);
      return SUCCESS(
        res,
        Message.queue.entered,
        {
          status: "ALLOWED",
        },
        HTTP.SUCCESS,
      );
    } else if (decision === "QUEUE") {
      // IF QUEUE LENGTH IS GREATER THAN 0, ADD THE UNIQUE USER ID TO THE QUEUE
      await REDIS.lpush("queue", userId);
      return SUCCESS(
        res,
        Message.queue.queued,
        {
          status: "QUEUED",
        },
        HTTP.CREATED,
      );
    } else {
      // BLOCK → reject
      return FAILURE(
        res,
        Message.queue.systemOverloaded,
        {
          status: "BLOCK",
        },
        HTTP.TOO_MANY_REQUESTS,
      );
    }
  } catch (error) {
    return next(error);
  }
};

export default { getEntries };
