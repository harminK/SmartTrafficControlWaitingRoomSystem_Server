import { Router, } from "express";
import { entryController } from "../../controllers/user/index.js";
const _Router = Router({
    strict: true,
    mergeParams: true,
    caseSensitive: true,
});
//*** CREATE NEW ENTRY ***//
_Router.route("/create-entry").post(entryController.getEntries);
export const router = _Router;
//# sourceMappingURL=entry.routes.js.map