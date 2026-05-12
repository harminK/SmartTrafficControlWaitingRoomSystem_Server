import { type Response } from "express";
import { Redis } from "@upstash/redis";
import { v4 as uuidv4 } from "uuid";
import { REDIS_TOKEN, REDIS_URL } from "../../config/config.js";
import { error } from "../../library/Logging.js";

//*** REDIS CLIENT ***//
export const REDIS = new Redis({
  url: REDIS_URL,
  token: REDIS_TOKEN,
});

//*** CREATE UNIQUE USER ID ***//
export const generateUserId = (): string => uuidv4();

/**
 * Success Response
 */
export const SUCCESS = (
  res: Response,
  message?: string,
  responseData?: unknown,
  statusCode: number = 200,
): Response => {
  return res.status(statusCode).json({
    status: "SUCCESS",
    message,
    responseData,
  });
};

/**
 * Error Response
 */
export const FAILURE = (
  res: Response,
  message?: string,
  responseData?: unknown,
  statusCode: number = 500,
): Response => {
  error(`Error: ${message}`);
  return res.status(statusCode).json({
    status: "ERROR",
    message,
    responseData,
  });
};
