// // src/utils/storage.js
// import { HISTORY_KEY } from "../constants.js";

// export const getHistory = () => {
//   const history = localStorage.getItem(HISTORY_KEY);
//   return history ? JSON.parse(history) : [];
// };

// export const saveHistory = (keyword, history) => {
//   if (!keyword || history.includes(keyword)) return history;
//   const updated = [keyword, ...history.slice(0, 4)];
//   localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
//   return updated;
// };



// src/utils/Storage.js

export const getHistory = () => {
  try {
    const saved = localStorage.getItem("searchHistory");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const saveHistory = (keyword, prev = []) => {
  const updated = [keyword, ...prev.filter((item) => item !== keyword)].slice(0, 10);
  localStorage.setItem("searchHistory", JSON.stringify(updated));
  return updated;
};

export const clearHistory = () => {
  localStorage.removeItem("searchHistory");
};
