import React from 'react'
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container d-flex flex-column justify-content-center align-items-center text-center" style={{minHeight:"70vh"}}>
      
      {/* Big 404 Text */}
      <h1 style={{fontSize:"120px", fontWeight:"700", color:"#387ed1"}}>
        404
      </h1>

      {/* Title */}
      <h2 className="mb-3">Oops! Page not found</h2>

      {/* Description */}
      <p className="text-muted mb-4" style={{maxWidth:"500px"}}>
        The page you are trying to access doesn’t exist or may have been moved.
        Let’s get you back to the homepage safely.
      </p>

      {/* Button */}
      <Link to="/">
        <button className="btn btn-primary px-4 py-2 fs-5">
          ⬅ Go back home
        </button>
      </Link>

    </div>
  );
}

export default NotFound;