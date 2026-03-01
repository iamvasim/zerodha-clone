import React from "react";

const Apps = () => {
  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: "#f7f9fc",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1 style={{ marginBottom: "50px" }}>Zerodha Apps</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* Kite */}
        <a
          href="https://kite.zerodha.com"
          target="_blank"
          rel="noreferrer"
          style={boxStyle}
        >
          <img
            src="https://zerodha.com/static/images/products-kite.png"
            alt="Kite"
            style={imgStyle}
          />
          <p>Kite</p>
        </a>

        {/* Console */}
        <a
          href="https://console.zerodha.com"
          target="_blank"
          rel="noreferrer"
          style={boxStyle}
        >
          <img
            src="https://zerodha.com/static/images/products-console.png"
            alt="Console"
            style={imgStyle}
          />
          <p>Console</p>
        </a>

        {/* Coin */}
        <a
          href="https://coin.zerodha.com"
          target="_blank"
          rel="noreferrer"
          style={boxStyle}
        >
          <img
            src="https://zerodha.com/static/images/products-coin.png"
            alt="Coin"
            style={imgStyle}
          />
          <p>Coin</p>
        </a>

        {/* Varsity */}
        
      </div>
    </div>
  );
};

const boxStyle = {
  width: "220px",
  height: "180px",
  backgroundColor: "white",
  borderRadius: "12px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  textDecoration: "none",
  color: "black",
  fontWeight: "bold",
};

const imgStyle = {
  width: "80px",
  marginBottom: "15px",
};

export default Apps;