var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import HTTP from "../../constants/httpStatusCode.js";
import Message from "../../constants/messageConstants.js";
import { decideUser } from "../../services/decision.service.js";
import { getSystemLoad } from "../../services/load.service.js";
import { FAILURE, REDIS, SUCCESS } from "../../utils/helper/index.js";
/**
 * ENTER THE QUEUE OR CHECK THE QUEUE STATUS
 */
const getEntries = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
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
        const banned = yield REDIS.get(`ban:${ip}`);
        if (banned) {
            return FAILURE(res, Message.ban.ipBanned, HTTP.FORBIDDEN);
        }
        // STORE USER ↔ IP (mapping) USE IN FUTURE
        // await REDIS.set(`user:${userId}:ip`, ip);
        /**
         * Get system load
         */
        const load = yield getSystemLoad();
        /**
         * Decide action
         */
        const decision = decideUser(load);
        /**
         * Get current user +  GET THE ENTIRE QUEUE FROM REDIS
         */
        const currentUser = yield REDIS.get("currentUser");
        const queue = yield REDIS.lrange("queue", 0, -1);
        /**
         * Prevent duplicates
         */
        if (currentUser === userId) {
            return SUCCESS(res, Message.queue.alreadyInside, { userId }, HTTP.SUCCESS);
        }
        // CHECK IF THE USER ID IS ALREADY IN THE QUEUE AND RETURN AN ERROR RESPONSE IF IT IS
        if (queue.includes(userId)) {
            return FAILURE(res, Message.queue.alreadyInQueue, HTTP.BAD_REQUEST);
        }
        // CHECK THE LENGTH OF THE QUEUE
        if (decision === "ALLOW" && !currentUser) {
            REDIS.set("currentUser", userId);
            return SUCCESS(res, Message.queue.entered, {}, HTTP.SUCCESS);
        }
        else if (decision === "QUEUE") {
            // IF QUEUE LENGTH IS GREATER THAN 0, ADD THE UNIQUE USER ID TO THE QUEUE
            yield REDIS.lpush("queue", userId);
            return SUCCESS(res, Message.queue.queued, {}, HTTP.CREATED);
        }
        else {
            // ✅ BLOCK → reject
            return FAILURE(res, Message.queue.systemOverloaded, HTTP.TOO_MANY_REQUESTS);
        }
    }
    catch (error) {
        return next(error);
    }
});
export default { getEntries };
// import express from "express";
// import dotenv from "dotenv";
// import { rateLimiter } from "./middleware/rateLimiter.middleware.js";
// import { banCheck } from "./middleware/ban.middleware.js";
// import { botDetection } from "./middleware/bot.middleware.js";
// dotenv.config();
// const app = express();
// app.use(express.json());
// /**
//  * 🔥 SECURITY LAYER (ORDER IMPORTANT)
//  */
// app.use(rateLimiter);   // 1. Limit requests
// app.use(banCheck);      // 2. Block banned users
// app.use(botDetection);  // 3. Detect bots
// /**
//  * Routes
//  */
// app.use("/api/v1/user", userRoutes);
//# sourceMappingURL=entry.controller.js.map