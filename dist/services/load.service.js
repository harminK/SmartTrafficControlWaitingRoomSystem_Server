var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { REDIS } from "../utils/helper/index.js";
/**
 * Calculate system load based on:
 * - current user (active)
 * - queue size
 */
export const getSystemLoad = () => __awaiter(void 0, void 0, void 0, function* () {
    const currentUser = yield REDIS.get("currentUser");
    const queueLength = yield REDIS.llen("queue");
    /**
     * Example formula:
     * 1 active user = 50 load
     * each queued user = 5 load
     */
    let load = 0;
    if (currentUser)
        load += 40;
    load += queueLength * 5;
    return Math.min(load, 100);
});
//# sourceMappingURL=load.service.js.map