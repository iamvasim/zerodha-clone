import React from "react";
function RightSection({
  imageURL,
  productName,
  productDescription,

  learnMore,
}) {
  return (
    <div className="container">
      <div className="row align-items-center">
        <div className="col-6">
          <h1>{productName}</h1>
          <p>{productDescription}</p>

          

          <a
            href={learnMore}
            className="me-4"
            style={{ textDecoration: "none" }}
          >
            {learnMore} <i className="fa fa-long-arrow-right ms-2"></i>
          </a>
        </div>

        <div className="col-6 p-3">
          <img src={imageURL} alt={productName} className="img-fluid" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
