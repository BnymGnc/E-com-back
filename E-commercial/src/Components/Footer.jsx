import React from "react";

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#f8f9fa",
        padding: "20px 0",
        textAlign: "center",
        marginTop: "auto",
        borderTop: "1px solid #e7e7e7",
        position: "relative",
        width: "100%",
        bottom: "0",
        
      }}
    >
      <div style={{ fontSize: "14px", color: "#6c757d" }}>
        © 2025 E-Shop. All rights reserved.
      </div>
      <div style={{ marginTop: "5px" }}>
        <a href="/about" style={{ margin: "0 10px", color: "#198754", textDecoration: "none" }}>About</a>
        <a href="/contact" style={{ margin: "0 10px", color: "#198754", textDecoration: "none" }}>Contact</a>
        <a href="/privacy" style={{ margin: "0 10px", color: "#198754", textDecoration: "none" }}>Privacy Policy</a>
      </div>
    </footer>
  );
}

export default Footer;
