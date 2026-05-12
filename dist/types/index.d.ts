/**
 * Decision Type
 */
export type Decision = "ALLOW" | "QUEUE" | "BLOCK";
/**
 * Log Entry Type
 * Represents a log entry for incoming requests
 */
export type LogEntry = {
    method: string;
    url: string;
    ip: string | undefined;
    time: string;
};
//# sourceMappingURL=index.d.ts.map