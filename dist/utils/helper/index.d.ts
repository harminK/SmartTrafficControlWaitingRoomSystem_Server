import { type Response } from "express";
import { Redis } from "@upstash/redis";
export declare const REDIS: Redis;
export declare const generateUserId: () => string;
/**
 * Success Response
 */
export declare const SUCCESS: (res: Response, message?: string, responseData?: unknown, statusCode?: number) => Response;
/**
 * Error Response
 */
export declare const FAILURE: (res: Response, message?: string, responseData?: unknown, statusCode?: number) => Response;
//# sourceMappingURL=index.d.ts.map