import {
  Router
} from "express";
import { banController } from "../../controllers/admin/index.js";

const _Router: Router = Router({
  strict: true,
  mergeParams: true,
  caseSensitive: true,
});

//*** CREATE NEW ENTRY ***//
_Router.route("/ban-user").post(banController.banUser);

export const router = _Router;
