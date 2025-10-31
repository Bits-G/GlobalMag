// import React from "react";
// import { ArrowLeft } from "lucide-react";

// const NewsDetail = ({ article, onBack }) => {
//   const containerStyles = {
//     display: "flex",
//     flexDirection: "column",
//     alignItems: "center",
//     padding: "20px",
//     backgroundColor: "#f8f9fa",
//     minHeight: "100vh",
//   };

//   const cardStyles = {
//     backgroundColor: "#fff",
//     borderRadius: "12px",
//     boxShadow: "0 3px 10px rgba(0,0,0,0.15)",
//     maxWidth: "800px",
//     width: "100%",
//     padding: "20px",
//     textAlign: "left",
//   };

//   const imageStyles = {
//     width: "100%",
//     height: "auto",
//     borderRadius: "10px",
//     marginBottom: "16px",
//   };

//   const titleStyles = {
//     fontSize: "1.6rem",
//     fontWeight: "bold",
//     marginBottom: "10px",
//   };

//   const descStyles = {
//     fontSize: "1rem",
//     color: "#333",
//     lineHeight: "1.6",
//   };

//   const linkStyles = {
//     display: "inline-block",
//     marginTop: "12px",
//     color: "#4f46e5",
//     textDecoration: "none",
//     fontWeight: "600",
//   };

//   const btnBack = {
//     display: "flex",
//     alignItems: "center",
//     color: "#fff",
//     backgroundColor: "#4f46e5",
//     border: "none",
//     borderRadius: "8px",
//     padding: "8px 12px",
//     marginBottom: "20px",
//     cursor: "pointer",
//   };

//   return (
//     <div style={containerStyles}>
//       <button style={btnBack} onClick={onBack}>
//         <ArrowLeft size={18} style={{ marginRight: "6px" }} /> Back
//       </button>

//       <div style={cardStyles}>
//         <img
//           src={article.urlToImage || "https://via.placeholder.com/600x400?text=No+Image"}
//           alt={article.title}
//           style={imageStyles}
//         />
//         <h1 style={titleStyles}>{article.title}</h1>
//         <p style={descStyles}>{article.content || article.description}</p>
//         <a href={article.url} 
//         // target="_blank" rel="noopener noreferrer" 
//         style={linkStyles}>
//           Read full article →
//         </a>
//       </div>
//     </div>
//   );
// };

// export default NewsDetail;



import React from "react";

const NewsDetail = ({ article, onBack }) => {
  if (!article) return null;

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "auto",
        backgroundColor: "#fff",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        marginTop: "20px",
      }}
    >
      <button
        onClick={onBack}
        style={{
          backgroundColor: "#4f46e5",
          color: "white",
          border: "none",
          borderRadius: "6px",
          padding: "8px 12px",
          cursor: "pointer",
          marginBottom: "16px",
        }}
      >
        ← Back to Articles
      </button>

      {article.urlToImage && (
        <img
          src={article.urlToImage}
          alt={article.title}
          style={{
            width: "100%",
            borderRadius: "8px",
            marginBottom: "16px",
          }}
        />
      )}

      <h2 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "10px" }}>
        {article.title}
      </h2>

      <p style={{ color: "#555", marginBottom: "16px" }}>{article.description}</p>
      <p style={{ fontSize: "0.95rem", lineHeight: "1.6", color: "#333" }}>{article.content}</p>

      {/* ✅ Added Read Full Article Link Here */}
      <a
        href={article.url}
        // target="_blank"
        // rel="noopener noreferrer"
        style={{
          display: "inline-block",
          marginTop: "20px",
          backgroundColor: "#4f46e5",
          color: "white",
          padding: "10px 16px",
          borderRadius: "6px",
          textDecoration: "none",
          fontWeight: "600",
        }}
      >
        Read Full Article ↗
      </a>
    </div>
  );
};

export default NewsDetail;
