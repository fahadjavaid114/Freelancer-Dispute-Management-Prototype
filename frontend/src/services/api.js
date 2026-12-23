// The archived backend entry point was empty. Avoid network calls until a demo service is available.
const unavailable = () => Promise.reject(new Error("Backend unavailable in the archived prototype"));
export const createDispute = unavailable;
export const getDisputes = unavailable;
export const getDisputeById = unavailable;
export const replyDispute = unavailable;
export const updateDispute = unavailable;
