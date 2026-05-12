var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import express, {} from "express";
import { info, error } from "./library/Logging.js";
import { FORNTEND_URL, PORT } from "./config/config.js";
import userRoutes from "./routes/user/index.js";
import adminRoutes from "./routes/admin/index.js";
import { rateLimiter } from "./middleware/rateLimiter.js";
import { botDetection } from "./middleware/bot.js";
import { banCheck } from "./middleware/ban.js";
import { circuitBreaker } from "./middleware/circuitBreaker.js";
import { REDIS } from "./utils/helper/index.js";
const app = express();
const StartServer = () => __awaiter(void 0, void 0, void 0, function* () {
    /**
     * START QUEUE WORKER
     * Runs in background
     */
    // StartQueueWorker();
    // MIDDELWARE FOR LOGGING REQUESTS AND RESPONSES
    app.use((req, res, next) => {
        /**
         * counts every incoming request
         */
        REDIS.incr("metrics:totalRequests");
        const start = Date.now();
        const ip = req.ip;
        const logData = {
            method: req.method,
            url: req.originalUrl,
            ip: req.ip,
            time: new Date().toISOString(),
        };
        REDIS.lpush("logs", JSON.stringify(logData));
        REDIS.ltrim("logs", 0, 100);
        info(`Incoming -> Method: [${req.method}] - Url: [${req.originalUrl}] - IP: [${ip}] - Time: [${new Date().toISOString()}]`);
        res.on("finish", () => {
            const duration = Date.now() - start;
            const logMessage = `Finish -> Method: [${req.method}] - Url: [${req.originalUrl}] - IP: [${ip}] - Status: [${res.statusCode}] - Duration: [${duration}ms] - Time: [${new Date().toISOString()}]`;
            // ✅ log level based on status
            if (res.statusCode >= 500) {
                error(logMessage);
            }
            else {
                info(logMessage);
            }
        });
        next();
    });
    // MIDDLEWARE FOR PARSING COOKIES AND JSON DATA
    // app.use(cookieParser());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(express.raw({ type: "application/octet-stream", limit: "10mb" }));
    /**
     * CORS Middleware
     */
    app.use((req, res, next) => {
        const origin = req.headers.origin;
        const allowedOrigins = FORNTEND_URL.split(",");
        /**
         * Allow only whitelisted origins
         */
        if (origin && allowedOrigins.includes(origin)) {
            res.header("Access-Control-Allow-Origin", origin);
        }
        /**
         * Allowed headers
         */
        res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
        /**
         * Allow cookies
         */
        res.header("Access-Control-Allow-Credentials", "true");
        /**
         * Expose custom headers
         */
        res.header("Access-Control-Expose-Headers", "X-Error-Message");
        /**
         * Handle preflight request
         */
        if (req.method === "OPTIONS") {
            res.header("Access-Control-Allow-Methods", "PUT, POST, PATCH, DELETE, GET");
            return res.status(200).json({});
        }
        next();
    });
    /**
     * 🔥 SECURITY LAYER (ORDER IMPORTANT)
     */
    app.use(banCheck); // Block banned users
    app.use(rateLimiter); // Limit requests
    app.use(botDetection); // Detect bots
    app.use(circuitBreaker); // Circuit breaker for stability
    // ROUTES FOR USER API ENDPOINTS AND ADMINISTRATION
    app.use("/api/v1/user", userRoutes);
    app.use("/api/v1/admin", adminRoutes);
    /**
     * HEALTH CHECK ENDPOINT
     * USED TO VERIFY SERVER
     */
    app.use("/health", (req, res) => {
        res.status(200).json({
            status: "OK",
            uptime: process.uptime(),
            timestamp: new Date().toISOString(),
            message: "Server is healthy",
        });
    });
    /**
     * RUNNING THE SERVER
     */
    try {
        app.listen(PORT, () => {
            info(`Server running on port http://localhost:${PORT}`);
        });
    }
    catch (err) {
        error("Failed to start server:");
        error(err instanceof Error ? err.message : err);
        process.exit(1);
    }
});
StartServer();
//# sourceMappingURL=index.js.map