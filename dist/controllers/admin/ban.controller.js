var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { REDIS } from "../../utils/helper/index.js";
const banUser = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { ip } = req.body;
        yield REDIS.set(`ban:${ip}`, "true", { ex: 600 });
        res.json({ message: "IP banned" });
    }
    catch (error) {
        next(error);
    }
});
export default { banUser };
//# sourceMappingURL=ban.controller.js.map