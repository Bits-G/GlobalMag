// src/constants/config.js

// IMPORTANT: This key is restricted to localhost by the provider.
export const NEWS_API_KEY = "cc2fc5a000cb4864970c9898067de639"; 

export const CATEGORIES = [
  { name: 'general', icon: 'Globe', label: 'Top Headlines' },
  { name: 'technology', icon: 'Cpu', label: 'Technology' },
  { name: 'business', icon: 'Lightbulb', label: 'Business' },
  { name: 'health', icon: 'HeartPulse', label: 'Health' },
  { name: 'science', icon: 'Atom', label: 'Science' },
  { name: 'sports', icon: 'Telescope', label: 'Sports' },
  { name: 'entertainment', icon: 'Film', label: 'Entertainment' },
];

export const HISTORY_KEY = 'news_app_search_history';

// Gemini API Configuration
export const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent";
export const GEMINI_API_KEY = ""; // Canvas provides this dynamically
