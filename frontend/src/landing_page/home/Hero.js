
import React from "react";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container py-5 mb-5">
      <div className="row align-items-center text-center">

        <div className="col-12">
          <img
            src="/images/hero.png"
            alt="Stock market and investment"
            className="img-fluid mb-5"
            style={{ maxHeight: "350px" }}
          />

          <h1 className="mt-4">
            Invest in everything
          </h1>

          <p className="fs-5 text-muted mt-3">
            Online platform to invest in stocks, derivatives,
            mutual funds, and more
          </p>

          <Link
            to="/signup"
            className="btn btn-primary btn-lg mt-3 px-5"
          >
            Signup Now
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Hero;
