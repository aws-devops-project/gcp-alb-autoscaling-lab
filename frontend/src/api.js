const BASE_URL = process.env.REACT_APP_BACKEND_URL;

export const callAPI = async (endpoint) => {
  const res = await fetch(`${BASE_URL}${endpoint}`);
  if (!res.ok) {
    throw new Error("API error");
  }
  return res.json();
};