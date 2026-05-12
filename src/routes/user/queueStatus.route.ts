import { Router } from "express";
import { queueStatusController } from "../../controllers/user/index.js";

const _Router: Router = Router({
  strict: true,
  mergeParams: true,
  caseSensitive: true,
});

//*** CREATE NEW ENTRY ***//
_Router.route("/status").get(queueStatusController.getQueueStatus);

export const router = _Router;
