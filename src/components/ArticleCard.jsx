// import React from "react";

// const ArticleCard = ({ article, onSelectArticle }) => {
//   const cardStyles = {
//     backgroundColor: "#fff",
//     borderRadius: "10px",
//     boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
//     overflow: "hidden",
//     cursor: "pointer",
//     display: "flex",
//     flexDirection: "column",
//     transition: "transform 0.2s ease, box-shadow 0.2s ease",
//   };

//   const imageStyles = {
//     width: "100%",
//     height: "180px",
//     objectFit: "cover",
//   };

//   const bodyStyles = {
//     padding: "12px 16px",
//   };

//   const titleStyles = {
//     fontSize: "1.1rem",
//     fontWeight: "600",
//     marginBottom: "6px",
//   };

//   const descStyles = {
//     fontSize: "0.9rem",
//     color: "#555",
//     marginBottom: "8px",
//   };

//   const btnStyles = {
//     backgroundColor: "#4f46e5",
//     color: "#fff",
//     border: "none",
//     borderRadius: "6px",
//     padding: "6px 10px",
//     cursor: "pointer",
//   };

//   return (
//     <div
//       style={cardStyles}
//       onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
//       onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
//       onClick={() => onSelectArticle(article)}
//     >
//       <img
//         src={article.urlToImage || "https://via.placeholder.com/300x200?text=No+Image"}
//         alt={article.title}
//         style={imageStyles}
//       />
//       <div style={bodyStyles}>
//         <h3 style={titleStyles}>{article.title?.slice(0, 70) || "No title available"}</h3>
//         <p style={descStyles}>
//           {article.description
//             ? article.description.slice(0, 100)
//             : "Click to read more details."}
//         </p>
//         <button style={btnStyles}>Read More</button>
//       </div>
//     </div>
//   );
// };

// export default ArticleCard;



// src/components/ArticleCard.jsx
import React from "react";

const ArticleCard = ({ article }) => {
  if (!article || !article.title) return null;

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "10px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt={article.title}
          style={{ width: "100%", height: "160px", objectFit: "cover" }}
        />
      )}

      <div style={{ padding: "12px" }}>
        <h3 style={{ fontSize: "1.1rem", fontWeight: "bold", marginBottom: "6px" }}>
          {article.title}
        </h3>
        <p style={{ color: "#555", fontSize: "0.9rem", marginBottom: "10px" }}>
          {article.description ? article.description.slice(0, 100) + "..." : ""}
        </p>

        <a
          href={article.url}
        //   target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            backgroundColor: "#4f46e5",
            color: "white",
            padding: "6px 12px",
            borderRadius: "6px",
            textDecoration: "none",
            fontSize: "0.9rem",
          }}
        >
          Read More ↗
        </a>
      </div>
    </div>
  );
};

export default ArticleCard;
