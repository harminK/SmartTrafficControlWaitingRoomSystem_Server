import type { Request, Response, NextFunction } from "express";
declare const _default: {
    getStats: (req: Request, res: Response, next: NextFunction) => Promise<void | Response>;
    getLogs: (req: Request, res: Response, next: NextFunction) => Promise<Response | void>;
    clearQueue: (req: Request, res: Response, next: NextFunction) => Promise<Response | void>;
    unbanAll: (req: Request, res: Response, next: NextFunction) => Promise<Response | void>;
};
export default _default;
//# sourceMappingURL=userInformestion.controller.d.ts.map