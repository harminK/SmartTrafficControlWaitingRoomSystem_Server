import { Router } from "express";
import { userInformationController } from "../../controllers/admin/index.js";
const _Router = Router({
    strict: true,
    mergeParams: true,
    caseSensitive: true,
});
//*** GET USER STATISTICS ***//
_Router.route("/status").get(userInformationController.getStats);
//*** GET LOGS ***//
_Router.route("/logs").get(userInformationController.getLogs);
//*** CLEAR QUEUE ***//
_Router.route("/clear-queue").post(userInformationController.clearQueue);
//*** UNBAN USER ***//
_Router.route("/unban-all").post(userInformationController.unbanAll);
export const router = _Router;
//# sourceMappingURL=userInformation.routes.js.map