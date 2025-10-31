// import React, { useState } from "react";

// const navStyle = {
//   width: "100%",
//   backgroundColor: "#111",
//   color: "white",
//   display: "flex",
//   flexDirection: "column",
//   alignItems: "center",
//   justifyContent: "center",
//   padding: "10px 20px",
//   position: "sticky",
//   top: 0,
//   zIndex: 1000,
// };

// const topRow = {
//   width: "100%",
//   display: "flex",
//   justifyContent: "space-between",
//   alignItems: "center",
//   flexWrap: "wrap",
//   maxWidth: "1200px",
// };

// const brandStyle = {
//   fontSize: "1.6rem",
//   fontWeight: "bold",
//   color: "#FFD700",
// };

// const navLinks = {
//   display: "flex",
//   flexWrap: "wrap",
//   justifyContent: "center",
//   gap: "10px",
//   listStyle: "none",
//   padding: 0,
//   margin: "10px 0",
// };

// const linkStyle = {
//   cursor: "pointer",
//   color: "white",
//   padding: "6px 10px",
//   borderRadius: "4px",
//   transition: "background 0.3s",
// };

// const searchStyle = {
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
//   gap: "5px",
//   marginTop: "8px",
// };

// const inputStyle = {
//   padding: "6px 10px",
//   borderRadius: "4px",
//   border: "1px solid #ccc",
//   width: "160px",
// };

// const buttonStyle = {
//   padding: "6px 12px",
//   backgroundColor: "#28a745",
//   color: "white",
//   border: "none",
//   borderRadius: "4px",
//   cursor: "pointer",
// };

// const Navbar = ({ setCategory }) => {
//   const [searchTerm, setSearchTerm] = useState("");

//   const handleSearch = (e) => {
//     e.preventDefault();
//     if (searchTerm.trim()) setCategory(searchTerm);
//   };

//   return (
//     <nav style={navStyle}>
//       <div style={topRow}>
//         <div style={brandStyle}>🌐 NewsMag-G</div>
//         <form style={searchStyle} onSubmit={handleSearch}>
//           <input
//             style={inputStyle}
//             type="search"
//             placeholder="Search..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//           <button style={buttonStyle} type="submit">Search</button>
//         </form>
//       </div>

//       <ul style={navLinks}>
//         {["technology", "business", "health", "science", "sports", "entertainment"].map((cat) => (
//           <li
//             key={cat}
//             style={linkStyle}
//             onMouseEnter={(e) => (e.target.style.background = "#333")}
//             onMouseLeave={(e) => (e.target.style.background = "transparent")}
//             onClick={() => setCategory(cat)}
//           >
//             {cat.charAt(0).toUpperCase() + cat.slice(1)}
//           </li>
//         ))}
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;







//////Perect Working Code👇//////
// src/components/Navbar.jsx
// import React, { useState, useEffect } from "react";
// import { Newspaper, Search } from "lucide-react";

// const Navbar = ({ keyword, setKeyword, handleSearch }) => {
//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);

//   useEffect(() => {
//     const handleResize = () => setScreenWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const navStyle = {
//     backgroundColor: "#fff",
//     boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
//     position: "sticky",
//     top: 0,
//     zIndex: 10,
//     width: "100%",
//     padding: "10px 16px",
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     flexWrap: "wrap",
//   };

//   const brandStyle = {
//     display: "flex",
//     alignItems: "center",
//     marginBottom: screenWidth < 640 ? "10px" : "0",
//   };

//   const inputContainer = {
//     display: "flex",
//     alignItems: "center",
//     gap: "8px",
//     marginTop: screenWidth < 640 ? "6px" : "0",
//     width: screenWidth < 480 ? "100%" : "auto",
//   };

//   const inputStyle = {
//     border: "1px solid #ccc",
//     borderRadius: "6px",
//     padding: "6px 10px",
//     width: screenWidth < 480 ? "70%" : "180px",
//   };

//   const buttonStyle = {
//     backgroundColor: "#4f46e5",
//     color: "#fff",
//     padding: "6px 10px",
//     border: "none",
//     borderRadius: "6px",
//     cursor: "pointer",
//   };

//   return (
//     <nav style={navStyle}>
//       <div style={brandStyle}>
//         <Newspaper style={{ color: "#4f46e5", marginRight: "8px" }} />
//         <h1 style={{ fontWeight: "800", fontSize: "1.5rem" }}>GlobalMag-G</h1>
//       </div>

//       <div style={inputContainer}>
//         <input
//           style={inputStyle}
//           placeholder="Search news..."
//           value={keyword}
//           onChange={(e) => setKeyword(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//         />
//         <button onClick={handleSearch} style={buttonStyle}>
//           <Search size={18} />
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;







import React from "react";
import { Search, Newspaper } from "lucide-react";

const Navbar = ({ keyword, setKeyword, handleSearch }) => {
  // 🔹 Inline styles for Navbar (desktop + mobile)
  const navbarStyles = {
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
  };

  const brandStyles = {
    display: "flex",
    alignItems: "center",
  };

  const titleStyles = {
    fontWeight: "800",
    fontSize: "1.5rem",
    color: "#111",
  };

  const searchContainer = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "6px",
    flexWrap: "wrap",
  };

  const inputStyles = {
    border: "1px solid #ccc",
    borderRadius: "6px",
    padding: "6px 10px",
    width: "200px",
    fontSize: "0.95rem",
    outline: "none",
    transition: "border-color 0.3s",
  };

  const buttonStyles = {
    backgroundColor: "#4f46e5",
    color: "white",
    padding: "6px 10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background-color 0.3s",
  };

  return (
    <nav style={navbarStyles}>
      {/* Logo / Brand */}
      <div style={brandStyles}>
        <Newspaper style={{ color: "#4f46e5", marginRight: "8px" }} size={24} />
        <h1 style={titleStyles}>GlobalMag</h1>
      </div>

      {/* Search Bar */}
      <div style={searchContainer}>
        <input
          type="text"
          placeholder="Search news..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          style={inputStyles}
        />
        <button
          onClick={handleSearch}
          style={buttonStyles}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#4338ca")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#4f46e5")}
        >
          <Search size={18} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
