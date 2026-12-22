
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{ backgroundColor: "#fafafa" }}>
      <div className="container border-top mt-5 py-5">
        <div className="row g-4">

          <div className="col-12 col-md-3">
            <Link to="/" className="text-decoration-none">
              <span className="fw-bold fs-3 text-primary">Zerodha</span>
            </Link>
            <p className="text-muted mt-3">
              © 2010 - 2026, Not Zerodha Broking Ltd.
              All rights reserved.
            </p>
          </div>

          <div className="col-6 col-md-3">
            <h6>Company</h6>
            <Link className="d-block mb-2" to="/about">About</Link>
            <Link className="d-block mb-2" to="/product">Products</Link>
            <Link className="d-block mb-2" to="/pricing">Pricing</Link>
            <Link className="d-block mb-2" to="/about">Careers</Link>
          </div>

          <div className="col-6 col-md-3">
            <h6>Support</h6>
            <Link className="d-block mb-2" to="/support">Contact</Link>
            <Link className="d-block mb-2" to="/support">Support Portal</Link>
            <Link className="d-block mb-2" to="/support">Downloads</Link>
          </div>

          <div className="col-6 col-md-3">
            <h6>Account</h6>
            <Link className="d-block mb-2" to="/signup">Open an account</Link>
            <Link className="d-block mb-2" to="/signup">Sign up</Link>
          </div>

        </div>

        <div className="mt-5 text-muted" style={{ fontSize: "13px" }}>
          <p>
            This is an educational clone project created for
            learning and demonstration purposes. It is not
            affiliated with or operated by Zerodha Broking Ltd.
          </p>

          <p>
            Investments in securities market are subject to
            market risks. Read all related documents carefully
            before investing.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;