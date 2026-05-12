var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { FAILURE, REDIS } from "../utils/helper/index.js";
import { Message } from "../languages/englishMessages.js";
import HTTP from "../constants/httpStatusCode.js";
/**
 * Detect bot behavior using request frequency
 */
export const botDetection = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const ip = req.ip;
        const key = `hits:${ip}`;
        /**
         * Increment request count
         */
        const count = yield REDIS.incr(key);
        /**
         * Set expiry for counter (5 sec window)
         */
        if (count === 1) {
            yield REDIS.expire(key, 5);
        }
        /**
         * If too many hits → ban
         */
        if (count > 10) {
            yield REDIS.set(`ban:${ip}`, "true", { ex: 300 }); // 5 min ban
            return FAILURE(res, Message.ban.botDetected, {
                status: "BLOCK",
            }, HTTP.TOO_MANY_REQUESTS);
        }
        next();
    }
    catch (err) {
        next(err);
    }
});
//# sourceMappingURL=bot.js.map