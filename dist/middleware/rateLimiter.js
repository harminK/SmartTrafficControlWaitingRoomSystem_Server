import rateLimit from "express-rate-limit";
/**
 * Rate Limiter Middleware
 * Limits number of requests per IP
 */
export const rateLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 5, // max 5 requests per IP
    message: {
        status: "ERROR",
        message: "Too many requests, please try again later",
    },
    standardHeaders: true,
    legacyHeaders: false,
});
//# sourceMappingURL=rateLimiter.js.map