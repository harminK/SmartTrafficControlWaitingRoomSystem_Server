import { clear } from "node:console";
export const Message = {
    common: {
        success: "Request successful",
        error: "Something went wrong",
    },
    queue: {
        entered: "You entered successfully",
        queued: "You have been added to the queue",
        alreadyInQueue: "You are already in the queue",
        alreadyInside: "You are already inside",
        positionFetched: "Queue position fetched",
        systemOverloaded: "System overloaded, try again later",
        empty: "Queue is empty",
        processing: "User is currently being processed",
        notInQueue: "User is not in the queue",
        cleared: "Queue cleared",
    },
    ban: {
        ipBanned: "Your IP has been banned due to suspicious activity",
        botDetected: "Bot detected. You are temporarily banned.",
        unbanned: "All users have been unbanned",
    },
    system: {
        health: "Server is healthy",
        unavailable: "Service is currently unavailable, please try again later",
    },
    user: {
        missingUserId: "User ID is required",
    },
};
//# sourceMappingURL=englishMessages.js.map