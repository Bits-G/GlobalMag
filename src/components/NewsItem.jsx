import React from "react";
import newsFallback from "../assets/news.jpg";

const NewsItem = ({ title, description, src, url }) => {
  const isMobile = window.innerWidth < 480;

  const cardStyle = {
    backgroundColor: "#1c1c1c",
    color: "white",
    borderRadius: "10px",
    overflow: "hidden",
    width: isMobile ? "90%" : "320px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)",
    transition: "transform 0.2s",
  };

  const imgStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  };

  const bodyStyle = {
    padding: "10px",
  };

  const titleStyle = {
    fontSize: "1rem",
    fontWeight: "bold",
    marginBottom: "6px",
  };

  const descStyle = {
    fontSize: "0.9rem",
    color: "#ccc",
    marginBottom: "10px",
  };

  const btnStyle = {
    padding: "6px 10px",
    backgroundColor: "#007BFF",
    border: "none",
    borderRadius: "4px",
    color: "white",
    cursor: "pointer",
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img src={src || newsFallback} alt={title} style={imgStyle} />
      <div style={bodyStyle}>
        <h5 style={titleStyle}>{title ? title.slice(0, 50) : "Untitled"}</h5>
        <p style={descStyle}>
          {description
            ? description.slice(0, 90)
            : "Stay updated with the latest global news and insights."}
        </p>
        <a href={url} target="_blank" rel="noopener noreferrer">
          <button style={btnStyle}>Read More</button>
        </a>
      </div>
    </div>
  );
};

export default NewsItem;
