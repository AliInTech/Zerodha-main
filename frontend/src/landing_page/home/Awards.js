
import React from "react";

function Awards() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 p-5">
          <div
            className="rounded-4 p-5 text-center"
            style={{
              background: "#f5f8ff",
              minHeight: "300px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div style={{ fontSize: "65px" }}>📈</div>
            <h2 className="mt-3">Invest Smartly</h2>
            <p className="text-muted">
              Build your financial future with smart investing.
            </p>
            <div className="d-flex justify-content-center gap-3 mt-3">
              <span className="badge bg-primary p-2">Stocks</span>
              <span className="badge bg-success p-2">Mutual Funds</span>
              <span className="badge bg-dark p-2">Bonds</span>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 p-5">
          <h1>Largest stock broker in India</h1>

          <p className="mb-4">
            2+ million Zerodha clients contribute to over 15% of all retail
            order volumes in India daily by trading and investing in:
          </p>

          <div className="row">
            <div className="col-6">
              <ul>
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>

            <div className="col-6">
              <ul>
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and Govt. Securities</li>
              </ul>
            </div>
          </div>

          <img
            src="/images/pressLogos.png"
            alt="Press and media banner"
            className="img-fluid mt-4"
            style={{ width: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}

export default Awards;
