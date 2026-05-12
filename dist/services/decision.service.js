/**
 * Decide user based on system load
 */
export const decideUser = (load) => {
    if (load >= 90)
        return "BLOCK"; // system overloaded
    if (load >= 70)
        return "QUEUE"; // high load → queue
    return "ALLOW"; // normal load
};
//# sourceMappingURL=decision.service.js.map