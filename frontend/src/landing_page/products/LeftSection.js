import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row align-items-center">
        <div className="col-6 p-3">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>

        <div className="col-6">
          <h1>{productName}</h1>
          <p>{productDescription}</p>

          {tryDemo && (
            <a
              href={tryDemo}
              className="me-4"
              style={{ textDecoration: "none" }}
            >
              {tryDemo} <i className="fa fa-long-arrow-right ms-2"></i>
            </a>
          )}

          {learnMore && (
            <a
              href={learnMore}
              className="me-4"
              style={{ textDecoration: "none" }}
            >
              {learnMore}
              <i className="fa fa-long-arrow-right ms-2"></i>
            </a>
          )}

          <div className="mt-3">
            <a href={googlePlay}>
              <img src="media/images/googlePlayBadge.svg" alt="googlePlay" />
            </a>

            <a href={appStore} className="ms-3">
              <img src="media/images/appstoreBadge.svg" alt="appStore" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
