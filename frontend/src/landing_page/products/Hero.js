import React from "react";

function Hero() {
  return (
    <div className="container text-center py-5 border-bottom">
      <h1 className="fw-semibold">Zerodha Products</h1>

      <h4 className="text-muted mt-3">
        Sleek, modern, and intuitive trading platforms
      </h4>

      <p className="mt-3">
        Check out our{" "}
        <a href=" " style={{ textDecoration: "none" }}>
          investment offerings
          <i className="fa fa-long-arrow-right ms-2"></i>
        </a>
      </p>
    </div>
  );
}

export default Hero;