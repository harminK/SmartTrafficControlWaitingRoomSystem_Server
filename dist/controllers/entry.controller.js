var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { FAILURE, REDIS, SUCCESS, generateUserId, } from "../utils/helper/index.js";
import { Message } from "../languages/englishMessages.js";
import HTTP from "../constants/httpStatusCode.js";
import { info } from "../library/Logging.js";
/**
 * ENTER THE QUEUE OR CHECK THE QUEUE STATUS
 */
const getEntries = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { userId } = req.body;
        // IF THERE IS NO USER ID IN THE REQUEST BODY, RETURN AN ERROR RESPONSE
        if (!userId) {
            return FAILURE(res, Message.user.missingUserId, HTTP.BAD_REQUEST);
        }
        // GET THE ENTIRE QUEUE FROM REDIS
        const queue = yield REDIS.lrange("queue", 0, -1);
        // CHECK IF THE USER ID IS ALREADY IN THE QUEUE AND RETURN AN ERROR RESPONSE IF IT IS
        if (queue.includes(userId)) {
            return FAILURE(res, Message.queue.alreadyInQueue, HTTP.BAD_REQUEST);
        }
        // CHECK THE LENGTH OF THE QUEUE
        if (queue.length === 0) {
            REDIS.lpush("queue", userId);
            return SUCCESS(res, Message.queue.entered, {}, HTTP.SUCCESS);
        }
        // IF QUEUE LENGTH IS GREATER THAN 0, ADD THE UNIQUE USER ID TO THE QUEUE
        yield REDIS.lpush("queue", userId);
        return SUCCESS(res, Message.queue.queued, {}, HTTP.CREATED);
    }
    catch (error) {
        return next(error);
    }
});
export default { getEntries };
//# sourceMappingURL=entry.controller.js.map