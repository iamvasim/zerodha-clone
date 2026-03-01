import React from "react";

function Education() {
  return (
    <div className="container p-3">
      <div className="row p-5">
        <div className="col-6 p-5">
          <img
            src="media/images/education.svg"
            alt="ecosystem"
            style={{ width: "90%" }}
          />
        </div>
        <div className="col-6 p-5">
          <h1 className="fs-2 mb-4">Free and open market education</h1>

          <p className="text-muted">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="/" style={{ textDecoration: "none" }}>
            Varsity
            <i className="fa fa-long-arrow-right ms-2" aria-hidden="true"></i>
          </a>
          <p className="text-muted mt-4">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a href="/" style={{ textDecoration: "none" }}>
          TradingQ&A 
            <i className="fa fa-long-arrow-right ms-2" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
