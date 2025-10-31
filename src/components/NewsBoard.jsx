// import React, { useState, useEffect } from "react";
// import NewsItem from "./NewsItem";

// const boardStyle = {
//   display: "flex",
//   flexWrap: "wrap",
//   justifyContent: "center",
//   gap: "20px",
//   marginTop: "20px",
//   width: "100%",
// };

// const headingStyle = {
//   fontSize: "1.8rem",
//   textAlign: "center",
//   color: "#222",
// };

// const NewsBoard = ({ category }) => {
//   const [articles, setArticles] = useState([]);

//   useEffect(() => {
//     const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
//     let url = "";
//     if (["technology", "business", "health", "science", "sports", "entertainment"].includes(category)) {
//       url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`;
//     } else {
//       url = `https://newsapi.org/v2/everything?q=${category}&apiKey=${API_KEY}`;
//     }

//     fetch(url)
//       .then((res) => res.json())
//       .then((data) => setArticles(data.articles || []))
//       .catch(() => setArticles([]));
//   }, [category]);

//   return (
//     <div style={{ width: "100%", textAlign: "center" }}>
//       <h2 style={headingStyle}>
//         Latest <span style={{ color: "red" }}>News</span>
//       </h2>
//       <div style={boardStyle}>
//         {articles.length > 0 ? (
//           articles.map((news, index) => (
//             <NewsItem
//               key={index}
//               title={news.title}
//               description={news.description}
//               src={news.urlToImage}
//               url={news.url}
//             />
//           ))
//         ) : (
//           <p style={{ color: "#666" }}>Loading or No Articles Found...</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default NewsBoard;






// src/components/NewsBoard.jsx
import React, { useState, useEffect } from "react";
import { CATEGORIES } from "../constants.js";
import ArticleCard from "./ArticleCard.jsx";

const NewsBoard = ({ articles, onSelectArticle, loading, error }) => {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const mainStyle = {
    flex: 1,
    padding: "20px",
    width: "100%",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns:
      screenWidth < 768
        ? "1fr"
        : screenWidth < 1024
        ? "repeat(2, 1fr)"
        : "repeat(3, 1fr)",
    gap: "20px",
  };

  return (
    <main style={mainStyle}>
      <h2
        style={{
          fontSize: "1.8rem",
          fontWeight: "bold",
          marginBottom: "16px",
          textAlign: screenWidth < 600 ? "center" : "left",
        }}
      >
        Top Headlines
      </h2>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && articles?.length > 0 && (
        <div style={gridStyle}>
          {articles.map((a, i) => (
            <ArticleCard key={i} article={a} onSelectArticle={onSelectArticle} />
          ))}
        </div>
      )}
    </main>
  );
};

export default NewsBoard;
