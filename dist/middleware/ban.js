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
import HTTP from "../constants/httpStatusCode.js";
import Messages from "../constants/messageConstants.js";
/**
 * Check if IP is banned
 */
export const banCheck = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const ip = req.ip;
        const banned = yield REDIS.get(`ban:${ip}`);
        if (banned) {
            return FAILURE(res, Messages.ban.ipBanned, {
                status: "BLOCK",
            }, HTTP.FORBIDDEN);
        }
        next();
    }
    catch (err) {
        next(err);
    }
});
//# sourceMappingURL=ban.js.map