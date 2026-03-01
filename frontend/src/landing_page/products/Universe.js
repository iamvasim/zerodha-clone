import React from "react";

function Universe() {
  return (
    <div className="container mt-5">

      {/* Heading */}
      <div className="text-center mb-5">
        <h1 className="mb-3">The Zerodha Universe</h1>
        <p className="text-muted">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      {/* Grid */}
      <div className="row text-center gx-5 gy-5 justify-content-center">

        <div className="col-lg-4 col-md-6">
          <img src="media/images/zerodhaFundhouse.png" alt="" className="img-fluid mb-3" style={{ width: "60%" }} />
          <p className="text-muted small">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>

        <div className="col-lg-4 col-md-6">
          <img src="media/images/sensibullLogo.svg" alt="" className="img-fluid mb-3" style={{ width: "60%" }} />
          <p className="text-muted small">
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and more.
          </p>
        </div>

        <div className="col-lg-4 col-md-6">
          <img src="media/images/tijori.svg" alt="" className="img-fluid mb-3" style={{ width: "60%" }} />
          <p className="text-muted small">
            Investment research platform that offers detailed insights on stocks,
            sectors, supply chains, and more.
          </p>
        </div>

        <div className="col-lg-4 col-md-6">
          <img src="media/images/streakLogo.png" alt="" className="img-fluid mb-3" style={{ width: "60%" }} />
          <p className="text-muted small">
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>
        </div>

        <div className="col-lg-4 col-md-6">
          <img src="media/images/smallcaseLogo.png" alt="" className="img-fluid mb-3" style={{ width: "60%" }} />
          <p className="text-muted small">
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
        </div>

        <div className="col-lg-4 col-md-6">
          <img src="media/images/dittoLogo.png" alt="" className="img-fluid mb-3" style={{ width: "60%" }} />
          <p className="text-muted small">
            Personalized advice on life and health insurance. No spam and no mis-selling.
          </p>
        </div>

      </div>

      {/* Button */}
      <div className="text-center mt-5">
        <button className="btn btn-primary px-5 py-2">
          Sign up for free
        </button>
      </div>

    </div>
  );
}

export default Universe;