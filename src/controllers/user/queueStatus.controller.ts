import type { Request, Response, NextFunction } from "express";
import { FAILURE, REDIS, SUCCESS } from "../../utils/helper/index.js";
import HTTP from "../../constants/httpStatusCode.js";
import { Message } from "../../languages/englishMessages.js";

/**
 * GET QUEUE STATUS
 * Returns:
 * - position in queue
 * - if currently active
 */
const getQueueStatus = async (
  req: Request<{}, {}, {}, { userId: string }>,
  res: Response,
  next: NextFunction,
): Promise<Response | void> => {
  try {
    const userId = req.query.userId;

    if (!userId) {
      return FAILURE(res, "userId is required", {}, HTTP.BAD_REQUEST);
    }

    /**
     * Get current active user
     */
    const currentUser = await REDIS.get<string>("currentUser");

    /**
     * If user is currently active
     */
    if (currentUser === userId) {
      return SUCCESS(
        res,
        Message.queue.processing,
        {
          status: "ALLOWED",
          position: 0,
          totalQueue: 0,
        },
        HTTP.SUCCESS,
      );
    }

    /**
     * Get queue
     */
    const queue = await REDIS.lrange<string>("queue", 0, -1);

    const index = queue.indexOf(userId);

    /**
     * If user not found
     */
    if (index === -1) {
      return SUCCESS(
        res,
        Message.queue.notInQueue,
        {
          status: "NOT_FOUND",
          position: -1,
          totalQueue: 0,
        },
        HTTP.SUCCESS,
      );
    }

    /**
     * Return position (+1 because index starts from 0)
     */
    return SUCCESS(
      res,
      Message.queue.positionFetched,
      {
        status: "QUEUED",
        position: index + 1,
        totalQueue: queue.length,
      },
      HTTP.SUCCESS,
    );
  } catch (error) {
    return next(error);
  }
};

export default { getQueueStatus };
