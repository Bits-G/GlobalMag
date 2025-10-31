// src/constants.js
import { Globe, Cpu, Atom, HeartPulse, Telescope, Film, Lightbulb } from 'lucide-react';

export const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY; // Stored in .env file

export const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent";

export const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const HISTORY_KEY = "news_app_search_history";

export const CATEGORIES = [
  { name: "general", icon: Globe, label: "Top Headlines" },
  { name: "technology", icon: Cpu, label: "Technology" },
  { name: "business", icon: Lightbulb, label: "Business" },
  { name: "health", icon: HeartPulse, label: "Health" },
  { name: "science", icon: Atom, label: "Science" },
  { name: "sports", icon: Telescope, label: "Sports" },
  { name: "entertainment", icon: Film, label: "Entertainment" },
];
