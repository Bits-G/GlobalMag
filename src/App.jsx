// // src/App.jsx
// import React, { useState, useEffect, useCallback } from "react";
// import Navbar from "./components/Navbar";
// import NewsBoard from "./components/NewsBoard";
// import { Search, History, Newspaper, X, Telescope } from "lucide-react";
// import { CATEGORIES } from "./constants.js";
// import { fetchNews } from "./utils/api.js";
// import { getHistory, saveHistory } from "./utils/Storage.js";
// import ArticleCard from "./components/ArticleCard.jsx";
// import NewsDetail from "./components/NewsDetail.jsx";

// // ✅ Inline CSS for App layout (responsive desktop & mobile)
// const appStyles = {
//   fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//   backgroundColor: "#f4f4f4",
//   color: "#222",
//   minHeight: "100vh",
//   display: "flex",
//   flexDirection: "column",
//   alignItems: "center",
//   padding: "0 10px",
// };

// const App = () => {
//   const [category, setCategory] = useState("general");
//   const [keyword, setKeyword] = useState("");
//   const [articles, setArticles] = useState([]);
//   const [history, setHistory] = useState(getHistory);
//   const [view, setView] = useState("list");
//   const [selectedArticle, setSelectedArticle] = useState(null);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const loadNews = useCallback(async (cat, key) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await fetchNews(cat, key);
//       if (data.status === "ok") {
//         setArticles(data.articles);
//         if (key) setHistory((prev) => saveHistory(key, prev));
//       } else setError(data.message);
//     } catch (e) {
//       console.error(e);
//       setError("Failed to fetch articles. Check API key or network.");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     if (view === "list") loadNews(category, keyword);
//   }, [category, keyword, view, loadNews]);

//   const handleSearch = () => {
//     if (keyword.trim()) {
//       setCategory("");
//       loadNews("", keyword.trim());
//     }
//   };

//   if (view === "detail")
//     return <NewsDetail article={selectedArticle} onBack={() => setView("list")} />;

//   return (
//     // 🔹 Replaced Tailwind "min-h-screen bg-gray-50" with inline style
//     <div style={appStyles}>
//       {/* Navbar */}
//       <nav
//         style={{
//           backgroundColor: "white",
//           boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//           position: "sticky",
//           top: 0,
//           zIndex: 10,
//           width: "100%",
//           padding: "10px 16px",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           flexWrap: "wrap",
//         }}
//       >
//         <div style={{ display: "flex", alignItems: "center" }}>
//           <Newspaper style={{ color: "#4f46e5", marginRight: "8px" }} />
//           <h1 style={{ fontWeight: "800", fontSize: "1.5rem" }}>GlobalMag</h1>
//         </div>

//         <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" }}>
//           <input
//             style={{
//               border: "1px solid #ccc",
//               borderRadius: "6px",
//               padding: "6px 10px",
//               width: "180px",
//             }}
//             placeholder="Search news..."
//             value={keyword}
//             onChange={(e) => setKeyword(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//           />
//           <button
//             onClick={handleSearch}
//             style={{
//               backgroundColor: "#4f46e5",
//               color: "white",
//               padding: "6px 10px",
//               border: "none",
//               borderRadius: "6px",
//               cursor: "pointer",
//             }}
//           >
//             <Search size={18} />
//           </button>
//         </div>
//       </nav>

//       {/* Sidebar + Main Content */}
//       <div
//         style={{
//           display: "flex",
//           width: "100%",
//           flexDirection: window.innerWidth < 1024 ? "column" : "row",
//         }}
//       >
//         {/* Sidebar (History) */}
//         <aside
//           style={{
//             backgroundColor: "#f0f0f0",
//             padding: "16px",
//             width: window.innerWidth < 1024 ? "100%" : "250px",
//           }}
//         >
//           <h3 style={{ fontWeight: "bold", marginBottom: "10px", display: "flex", alignItems: "center" }}>
//             <History size={16} style={{ marginRight: "6px" }} /> Recent Searches
//           </h3>
//           <ul style={{ listStyle: "none", padding: 0 }}>
//             {history.length ? (
//               history.map((item, i) => (
//                 <li key={i} style={{ marginBottom: "6px" }}>
//                   <button
//                     onClick={() => loadNews("", item)}
//                     style={{
//                       color: "#4f46e5",
//                       background: "none",
//                       border: "none",
//                       textDecoration: "underline",
//                       cursor: "pointer",
//                       fontSize: "0.95rem",
//                     }}
//                   >
//                     {item}
//                   </button>
//                 </li>
//               ))
//             ) : (
//               <p style={{ fontSize: "0.9rem", color: "#777" }}>No searches yet.</p>
//             )}
//           </ul>
//         </aside>

//         {/* Main Content */}
//         <main style={{ flex: 1, padding: "20px" }}>
//           <h2 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "16px" }}>Top Headlines</h2>

//           {loading && <p>Loading...</p>}
//           {error && <p style={{ color: "red" }}>{error}</p>}

//           {!loading && !error && (
//             <div
//               style={{
//                 display: "grid",
//                 gridTemplateColumns:
//                   window.innerWidth < 768
//                     ? "1fr"
//                     : window.innerWidth < 1024
//                     ? "repeat(2, 1fr)"
//                     : "repeat(3, 1fr)",
//                 gap: "20px",
//               }}
//             >
//               {articles.map((a, i) => (
//                 <ArticleCard
//                   key={i}
//                   article={a}
//                   onSelectArticle={(a) => {
//                     setSelectedArticle(a);
//                     setView("detail");
//                   }}
//                 />
//               ))}
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default App;







///////Perfect working code here👇///////
// src/App.jsx
// import React, { useState, useEffect, useCallback } from "react";
// import Navbar from "./components/Navbar";
// import NewsBoard from "./components/NewsBoard";
// import { Search, History, Newspaper } from "lucide-react";
// import { fetchNews } from "./utils/api.js";
// import { getHistory, saveHistory } from "./utils/Storage.js";
// import ArticleCard from "./components/ArticleCard.jsx";
// import NewsDetail from "./components/NewsDetail.jsx";

// const appStyles = {
//   fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//   backgroundColor: "#f4f4f4",
//   color: "#222",
//   minHeight: "100vh",
//   display: "flex",
//   flexDirection: "column",
//   alignItems: "center",
//   padding: "0 10px",
// };

// const App = () => {
//   const [category, setCategory] = useState("general");
//   const [keyword, setKeyword] = useState("");
//   const [articles, setArticles] = useState([]);
//   const [history, setHistory] = useState(getHistory);
//   const [view, setView] = useState("list");
//   const [selectedArticle, setSelectedArticle] = useState(null);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // ✅ Responsive width tracking
//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//   useEffect(() => {
//     const handleResize = () => setScreenWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const loadNews = useCallback(async (cat, key) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await fetchNews(cat, key);
//       if (data.status === "ok") {
//         setArticles(data.articles);
//         if (key) setHistory((prev) => saveHistory(key, prev));
//       } else setError(data.message);
//     } catch (e) {
//       console.error(e);
//       setError("Failed to fetch articles. Check API key or network.");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     if (view === "list") loadNews(category, keyword);
//   }, [category, keyword, view, loadNews]);

//   const handleSearch = () => {
//     if (keyword.trim()) {
//       setCategory("");
//       loadNews("", keyword.trim());
//     }
//   };

//   if (view === "detail")
//     return <NewsDetail article={selectedArticle} onBack={() => setView("list")} />;

//   return (
//     <div style={appStyles}>
//       {/* Navbar */}
//       <nav
//         style={{
//           backgroundColor: "white",
//           boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//           position: "sticky",
//           top: 0,
//           zIndex: 10,
//           width: "100%",
//           padding: "10px 16px",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           flexWrap: "wrap",
//         }}
//       >
//         <div style={{ display: "flex", alignItems: "center" }}>
//           <Newspaper style={{ color: "#4f46e5", marginRight: "8px" }} />
//           <h1 style={{ fontWeight: "800", fontSize: "1.5rem" }}>GlobalMag</h1>
//         </div>

//         <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" }}>
//           <input
//             style={{
//               border: "1px solid #ccc",
//               borderRadius: "6px",
//               padding: "6px 10px",
//               width: "180px",
//             }}
//             placeholder="Search news..."
//             value={keyword}
//             onChange={(e) => setKeyword(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//           />
//           <button
//             onClick={handleSearch}
//             style={{
//               backgroundColor: "#4f46e5",
//               color: "white",
//               padding: "6px 10px",
//               border: "none",
//               borderRadius: "6px",
//               cursor: "pointer",
//             }}
//           >
//             <Search size={18} />
//           </button>
//         </div>
//       </nav>

//       {/* Sidebar + Main */}
//       <div
//         style={{
//           display: "flex",
//           width: "100%",
//           flexDirection: screenWidth < 1024 ? "column" : "row",
//         }}
//       >
//         {/* Sidebar */}
//         <aside
//           style={{
//             backgroundColor: "#f0f0f0",
//             padding: "16px",
//             width: screenWidth < 1024 ? "100%" : "250px",
//           }}
//         >
//           <h3 style={{ fontWeight: "bold", marginBottom: "10px", display: "flex", alignItems: "center" }}>
//             <History size={16} style={{ marginRight: "6px" }} /> Recent Searches
//           </h3>
//           <ul style={{ listStyle: "none", padding: 0 }}>
//             {history.length ? (
//               history.map((item, i) => (
//                 <li key={i} style={{ marginBottom: "6px" }}>
//                   <button
//                     onClick={() => loadNews("", item)}
//                     style={{
//                       color: "#4f46e5",
//                       background: "none",
//                       border: "none",
//                       textDecoration: "underline",
//                       cursor: "pointer",
//                       fontSize: "0.95rem",
//                     }}
//                   >
//                     {item}
//                   </button>
//                 </li>
//               ))
//             ) : (
//               <p style={{ fontSize: "0.9rem", color: "#777" }}>No searches yet.</p>
//             )}
//           </ul>
//         </aside>

//         {/* Main */}
//         <main style={{ flex: 1, padding: "20px" }}>
//           <h2 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "16px" }}>Top Headlines</h2>

//           {loading && <p>Loading...</p>}
//           {error && <p style={{ color: "red" }}>{error}</p>}

//           {!loading && !error && (
//             <div
//               style={{
//                 display: "grid",
//                 gridTemplateColumns:
//                   screenWidth < 768
//                     ? "1fr"
//                     : screenWidth < 1024
//                     ? "repeat(2, 1fr)"
//                     : "repeat(3, 1fr)",
//                 gap: "20px",
//               }}
//             >
//               {articles.map((a, i) => (
//                 <ArticleCard
//                   key={i}
//                   article={a}
//                   onSelectArticle={(a) => {
//                     setSelectedArticle(a);
//                     setView("detail");
//                   }}
//                 />
//               ))}
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default App;






// src/App.jsx
// import React, { useState, useEffect, useCallback } from "react";
// import Navbar from "./components/Navbar";
// import NewsBoard from "./components/NewsBoard";
// import { History } from "lucide-react";
// import { fetchNews } from "./utils/api.js";
// import { getHistory, saveHistory } from "./utils/Storage.js";
// import NewsDetail from "./components/NewsDetail.jsx";

// const appStyles = {
//   fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//   backgroundColor: "#f4f4f4",
//   color: "#222",
//   minHeight: "100vh",
//   display: "flex",
//   flexDirection: "column",
//   alignItems: "center",
//   padding: "0 10px",
// };

// const App = () => {
//   const [category, setCategory] = useState("general");
//   const [keyword, setKeyword] = useState("");
//   const [articles, setArticles] = useState([]);
//   const [history, setHistory] = useState(getHistory);
//   const [view, setView] = useState("list");
//   const [selectedArticle, setSelectedArticle] = useState(null);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // ✅ Track screen width for responsive layout
//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//   useEffect(() => {
//     const handleResize = () => setScreenWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // ✅ Fetch news function
//   const loadNews = useCallback(async (cat, key) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await fetchNews(cat, key);
//       if (data.status === "ok") {
//         setArticles(data.articles);
//         if (key) setHistory((prev) => saveHistory(key, prev));
//       } else setError(data.message);
//     } catch (e) {
//       console.error(e);
//       setError("Failed to fetch articles. Check API key or network.");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     if (view === "list") loadNews(category, keyword);
//   }, [category, keyword, view, loadNews]);

//   const handleSearch = () => {
//     if (keyword.trim()) {
//       setCategory("");
//       loadNews("", keyword.trim());
//     }
//   };

//   if (view === "detail")
//     return <NewsDetail article={selectedArticle} onBack={() => setView("list")} />;

//   return (
//     <div style={appStyles}>
//       {/* ✅ Navbar Component */}
//       <Navbar keyword={keyword} setKeyword={setKeyword} handleSearch={handleSearch} />

//       {/* ✅ Sidebar + NewsBoard Layout */}
//       <div
//         style={{
//           display: "flex",
//           width: "100%",
//           flexDirection: screenWidth < 1024 ? "column" : "row",
//         }}
//       >
//         {/* Sidebar - Recent Searches */}
//         <aside
//           style={{
//             backgroundColor: "#f0f0f0",
//             padding: "16px",
//             width: screenWidth < 1024 ? "100%" : "250px",
//             borderRadius: "8px",
//             boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
//             marginBottom: screenWidth < 1024 ? "12px" : "0",
//           }}
//         >
//           <h3
//             style={{
//               fontWeight: "bold",
//               marginBottom: "10px",
//               display: "flex",
//               alignItems: "center",
//             }}
//           >
//             <History size={16} style={{ marginRight: "6px" }} /> Recent Searches
//           </h3>
//           <ul style={{ listStyle: "none", padding: 0 }}>
//             {history.length ? (
//               history.map((item, i) => (
//                 <li key={i} style={{ marginBottom: "6px" }}>
//                   <button
//                     onClick={() => loadNews("", item)}
//                     style={{
//                       color: "#4f46e5",
//                       background: "none",
//                       border: "none",
//                       textDecoration: "underline",
//                       cursor: "pointer",
//                       fontSize: "0.95rem",
//                     }}
//                   >
//                     {item}
//                   </button>
//                 </li>
//               ))
//             ) : (
//               <p style={{ fontSize: "0.9rem", color: "#777" }}>No searches yet.</p>
//             )}
//           </ul>
//         </aside>

//         {/* ✅ Main Content - NewsBoard */}
//         <NewsBoard
//           articles={articles}
//           loading={loading}
//           error={error}
//           onSelectArticle={(a) => {
//             setSelectedArticle(a);
//             setView("detail");
//           }}
//         />
//       </div>
//     </div>
//   );
// };

// export default App;




/////////Perect Working Code WIth Implemented with recent history delete feature and stop trigger everytime///////
// src/App.jsx
// import React, { useState, useEffect, useCallback } from "react";
// import Navbar from "./components/Navbar";
// import NewsBoard from "./components/NewsBoard";
// import { History, Trash2 } from "lucide-react";
// import { fetchNews } from "./utils/api.js";
// import { getHistory, saveHistory } from "./utils/Storage.js";
// import NewsDetail from "./components/NewsDetail.jsx";

// const appStyles = {
//   fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
//   backgroundColor: "#f4f4f4",
//   color: "#222",
//   minHeight: "100vh",
//   display: "flex",
//   flexDirection: "column",
//   alignItems: "center",
//   padding: "0 10px",
// };

// const App = () => {
//   const [category, setCategory] = useState("general");
//   const [keyword, setKeyword] = useState("");
//   const [articles, setArticles] = useState([]);
//   const [history, setHistory] = useState(getHistory);
//   const [view, setView] = useState("list");
//   const [selectedArticle, setSelectedArticle] = useState(null);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // ✅ Responsive width
//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//   useEffect(() => {
//     const handleResize = () => setScreenWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   // ✅ Load news (only when user triggers search)
//   const loadNews = useCallback(async (cat, key) => {
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await fetchNews(cat, key);
//       if (data.status === "ok") {
//         setArticles(data.articles);
//         if (key && key.trim()) setHistory((prev) => saveHistory(key.trim(), prev));
//       } else setError(data.message);
//     } catch (e) {
//       console.error(e);
//       setError("Failed to fetch articles. Check API key or network.");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   // ✅ Initial load only (default category)
//   useEffect(() => {
//     if (view === "list" && !keyword) loadNews(category, "");
//   }, [category, keyword, view, loadNews]);

//   // ✅ Triggered only when user presses Enter or clicks Search
//   const handleSearch = () => {
//     if (keyword.trim()) {
//       setCategory("");
//       loadNews("", keyword.trim());
//     }
//   };

//   // ✅ Delete one history item
//   const deleteHistoryItem = (itemToDelete) => {
//     const updated = history.filter((item) => item !== itemToDelete);
//     setHistory(updated);
//     localStorage.setItem("newsHistory", JSON.stringify(updated));
//   };

//   // ✅ Clear all history
//   const clearAllHistory = () => {
//     setHistory([]);
//     localStorage.removeItem("newsHistory");
//   };

//   if (view === "detail")
//     return <NewsDetail article={selectedArticle} onBack={() => setView("list")} />;

//   return (
//     <div style={appStyles}>
//       {/* ✅ Navbar */}
//       <Navbar keyword={keyword} setKeyword={setKeyword} handleSearch={handleSearch} />

//       {/* ✅ Sidebar + NewsBoard */}
//       <div
//         style={{
//           display: "flex",
//           width: "100%",
//           flexDirection: screenWidth < 1024 ? "column" : "row",
//         }}
//       >
//         {/* Sidebar */}
//         <aside
//           style={{
//             backgroundColor: "#f0f0f0",
//             padding: "16px",
//             width: screenWidth < 1024 ? "100%" : "250px",
//             borderRadius: "8px",
//             boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
//             marginBottom: screenWidth < 1024 ? "12px" : "0",
//           }}
//         >
//           <div
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               marginBottom: "10px",
//             }}
//           >
//             <h3
//               style={{
//                 fontWeight: "bold",
//                 display: "flex",
//                 alignItems: "center",
//               }}
//             >
//               <History size={16} style={{ marginRight: "6px" }} /> Recent Searches
//             </h3>
//             {history.length > 0 && (
//               <button
//                 onClick={clearAllHistory}
//                 style={{
//                   background: "none",
//                   border: "none",
//                   cursor: "pointer",
//                   color: "red",
//                 }}
//                 title="Clear all history"
//               >
//                 <Trash2 size={16} />
//               </button>
//             )}
//           </div>

//           <ul style={{ listStyle: "none", padding: 0 }}>
//             {history.length ? (
//               history.map((item, i) => (
//                 <li
//                   key={i}
//                   style={{
//                     marginBottom: "6px",
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                   }}
//                 >
//                   <button
//                     onClick={() => loadNews("", item)}
//                     style={{
//                       color: "#4f46e5",
//                       background: "none",
//                       border: "none",
//                       textDecoration: "underline",
//                       cursor: "pointer",
//                       fontSize: "0.95rem",
//                     }}
//                   >
//                     {item}
//                   </button>
//                   <button
//                     onClick={() => deleteHistoryItem(item)}
//                     style={{
//                       background: "none",
//                       border: "none",
//                       color: "gray",
//                       cursor: "pointer",
//                       marginLeft: "8px",
//                     }}
//                     title="Delete this search"
//                   >
//                     ✕
//                   </button>
//                 </li>
//               ))
//             ) : (
//               <p style={{ fontSize: "0.9rem", color: "#777" }}>No searches yet.</p>
//             )}
//           </ul>
//         </aside>

//         {/* ✅ NewsBoard (main content) */}
//         <NewsBoard
//           articles={articles}
//           loading={loading}
//           error={error}
//           onSelectArticle={(a) => {
//             setSelectedArticle(a);
//             setView("detail");
//           }}
//         />
//       </div>
//     </div>
//   );
// };

// export default App;






// src/App.jsx
import React, { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import NewsBoard from "./components/NewsBoard";
import { Search, History, Newspaper } from "lucide-react";
import { fetchNews } from "./utils/api.js";
import { getHistory, saveHistory } from "./utils/Storage.js";
import ArticleCard from "./components/ArticleCard.jsx";

const appStyles = {
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  backgroundColor: "#f4f4f4",
  color: "#222",
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "0 10px",
};

const App = () => {
  const [category, setCategory] = useState("general");
  const [keyword, setKeyword] = useState("");
  const [articles, setArticles] = useState([]);
  const [history, setHistory] = useState(getHistory);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Responsive width tracking
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const loadNews = useCallback(async (cat, key) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchNews(cat, key);
      if (data.status === "ok") {
        setArticles(data.articles);
        if (key) setHistory((prev) => saveHistory(key, prev));
      } else setError(data.message);
    } catch (e) {
      console.error(e);
      setError("Failed to fetch articles. Check API key or network.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
  if (category) {
    loadNews(category, "");
  }
}, [category, loadNews]);


  const handleSearch = () => {
    if (keyword.trim()) {
      setCategory("");
      loadNews("", keyword.trim());
    }
  };

  return (
    <div style={appStyles}>
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "white",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          position: "sticky",
          top: 0,
          zIndex: 10,
          width: "100%",
          padding: "10px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <Newspaper style={{ color: "#4f46e5", marginRight: "8px" }} />
          <h1 style={{ fontWeight: "800", fontSize: "1.5rem" }}>GlobalMag-G</h1>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" }}>
          <input
            style={{
              border: "1px solid #ccc",
              borderRadius: "6px",
              padding: "6px 10px",
              width: "180px",
            }}
            placeholder="Search news..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button
            onClick={handleSearch}
            disabled={!keyword.trim()}
            style={{
              backgroundColor: "#4f46e5",
              color: "white",
              padding: "6px 10px",
              border: "none",
              borderRadius: "6px",
              cursor: keyword.trim() ? "pointer": "not-allowed",
            }}
          >
            <Search size={18} />
          </button>
        </div>
      </nav>

      {/* Sidebar + Main */}
      <div
        style={{
          display: "flex",
          width: "100%",
          flexDirection: screenWidth < 1024 ? "column" : "row",
        }}
      >
        {/* Sidebar */}
        <aside
          style={{
            backgroundColor: "#f0f0f0",
            padding: "16px",
            width: screenWidth < 1024 ? "100%" : "250px",
            borderRight: screenWidth >= 1024 ? "1px solid #ddd" : "none",
          }}
        >
          <h3
            style={{
              fontWeight: "bold",
              marginBottom: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ display: "flex", alignItems: "center" }}>
              <History size={16} style={{ marginRight: "6px" }} /> Recent Searches
            </span>
            {history.length > 0 && (
              <button
                onClick={() => {
                  setHistory([]);
                  localStorage.removeItem("searchHistory");
                }}
                style={{
                  background: "none",
                  border: "none",
                  color: "red",
                  fontSize: "0.85rem",
                  cursor: "pointer",
                }}
              >
                Clear All
              </button>
            )}
          </h3>

          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {history.length ? (
              history.map((item, i) => (
                <li
                  key={i}
                  style={{
                    marginBottom: "8px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderBottom: "1px solid #ddd",
                    paddingBottom: "4px",
                  }}
                >
                  <button
                    onClick={() => loadNews("", item)}
                    style={{
                      color: "#4f46e5",
                      background: "none",
                      border: "none",
                      textDecoration: "underline",
                      cursor: "pointer",
                      fontSize: "0.95rem",
                      flex: 1,
                      textAlign: "left",
                    }}
                  >
                    {item}
                  </button>
                  <button
                    onClick={() => {
                      const newHistory = history.filter((_, idx) => idx !== i);
                      setHistory(newHistory);
                      localStorage.setItem("searchHistory", JSON.stringify(newHistory));
                    }}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#888",
                      cursor: "pointer",
                      marginLeft: "6px",
                    }}
                    title="Delete"
                  >
                    ❌
                  </button>
                </li>
              ))
            ) : (
              <p style={{ fontSize: "0.9rem", color: "#777" }}>No searches yet.</p>
            )}
          </ul>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, padding: "20px" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "16px" }}>Top Headlines</h2>

          {loading && <p>Loading...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}

          {/* {!loading && !error && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  screenWidth < 768
                    ? "1fr"
                    : screenWidth < 1024
                    ? "repeat(2, 1fr)"
                    : "repeat(3, 1fr)",
                gap: "20px",
              }}
            >
              {articles.map((a, i) => (
                <ArticleCard key={i} article={a} />
              ))}
            </div>
          )} */}
          {!loading && !error && (
          <>
            {articles.length === 0 ? (
              <p
                style={{
                  textAlign: "center",
                  color: "#555",
                  fontSize: "1.1rem",
                  marginTop: "40px",
                }}
              >
                🔍 Search Article Not Found
              </p>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    screenWidth < 768
                      ? "1fr"
                      : screenWidth < 1024
                      ? "repeat(2, 1fr)"
                      : "repeat(3, 1fr)",
                  gap: "20px",
                }}
              >
                {articles.map((a, i) => (
                  <ArticleCard key={i} article={a} />
                ))}
              </div>
            )}
          </>
        )}

        </main>
      </div>
    </div>
  );
};

export default App;
