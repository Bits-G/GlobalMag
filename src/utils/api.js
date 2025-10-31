import { NEWS_API_KEY, CATEGORIES } from "../constants.js";

export const exponentialBackoffFetch = async (url, options, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise((res) => setTimeout(res, Math.pow(2, i) * 1000));
    }
  }
};

// export const fetchNews = async (category, keyword) => {
//   let url = "";
//   const isCategory = CATEGORIES.some((c) => c.name === category) && !keyword;

//   if (isCategory) {
//     url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${NEWS_API_KEY}`;
//   } else {
//     const query = keyword || category;
//     url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&apiKey=${NEWS_API_KEY}`;
//   }

//   return exponentialBackoffFetch(url);
// };


export const fetchNews = async (category, keyword) => {
  if (!category && !keyword) {
    return { status: "error", message: "No category or keyword provided" };
  }

  let url = "";

  const isCategory = CATEGORIES.some(c => c.name === category) && !keyword;

  if (isCategory) {
    url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${NEWS_API_KEY}`;
  } else {
    const query = keyword || category;
    url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&apiKey=${NEWS_API_KEY}`;
  }

  return exponentialBackoffFetch(url);
};
