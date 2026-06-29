import API from "./api";

// Register User
export const registerUser = async (userData) => {
  return await API.post("/auth/register", userData);
};

// Login User
export const loginUser = async (userData) => {
  return await API.post("/auth/login", userData);
};