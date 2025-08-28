// Centralized app constants

export const ROLES = {
  MANAGER: "manager",
  INTERN: "intern",
};

export const STATUSES = {
  TODO: "To Do",
  IN_PROGRESS: "In Progress",
  DONE: "Done",
};

export const STATUS_LIST = Object.values(STATUSES);

export const STORAGE_KEYS = {
  USER: "user",
  TOKEN: "token",
};

// Point this to your deployed backend when ready
export const API_BASE =
  process.env.REACT_APP_API_BASE || "https://agh-backend.onrender.com/api";
