export declare const Message: {
    readonly common: {
        readonly success: "Request successful";
        readonly error: "Something went wrong";
    };
    readonly queue: {
        readonly entered: "You entered successfully";
        readonly queued: "You have been added to the queue";
        readonly alreadyInQueue: "You are already in the queue";
        readonly alreadyInside: "You are already inside";
        readonly positionFetched: "Queue position fetched";
        readonly systemOverloaded: "System overloaded, try again later";
        readonly empty: "Queue is empty";
        readonly processing: "User is currently being processed";
        readonly notInQueue: "User is not in the queue";
        readonly cleared: "Queue cleared";
    };
    readonly ban: {
        readonly ipBanned: "Your IP has been banned due to suspicious activity";
        readonly botDetected: "Bot detected. You are temporarily banned.";
        readonly unbanned: "All users have been unbanned";
    };
    readonly system: {
        readonly health: "Server is healthy";
        readonly unavailable: "Service is currently unavailable, please try again later";
    };
    readonly user: {
        readonly missingUserId: "User ID is required";
    };
};
export type MessageType = typeof Message;
//# sourceMappingURL=englishMessages.d.ts.map