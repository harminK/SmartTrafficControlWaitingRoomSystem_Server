import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { entryController } from "../../controllers/user/index.js";

const _Router: Router = Router({
  strict: true,
  mergeParams: true,
  caseSensitive: true,
});

//*** CREATE NEW ENTRY ***//
_Router.route("/create").post(entryController.getEntries);

export const router = _Router;
