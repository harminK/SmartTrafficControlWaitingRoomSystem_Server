type LogInput = string | Error | unknown;
declare const info: (args: LogInput) => void;
declare const warn: (args: LogInput) => void;
declare const error: (args: LogInput) => void;
declare const debug: (args: LogInput) => void;
declare const success: (args: LogInput) => void;
declare const processing: (args: LogInput) => void;
export { info, warn, error, debug, success, processing };
//# sourceMappingURL=Logging.d.ts.map