import type { NextFunction, Request, Response } from "express";
import { REDIS } from "../../utils/helper/index.js";

const banUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { ip } = req.body;

    await REDIS.set(`ban:${ip}`, "true", { ex: 600 });

    res.json({ message: "IP banned" });
  } catch (error) {
    next(error);
  }
};

export default { banUser };
