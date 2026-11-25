import { Link } from "react-router-dom";

const Brand = ({ footer = false }) => (
  <Link
    to="/"
    aria-label="Zayn Levi Technologies home"
    className={`brand-lockup ${footer ? "brand-lockup-footer" : ""}`}
  >
    <svg className="brand-mark" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="brand-gradient" x1="20" y1="88" x2="94" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#075BDB" />
          <stop offset="0.52" stopColor="#087EFF" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <path
        fill="none"
        stroke="#075BDB"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="14"
        d="M22 61V32a12 12 0 0 1 12-12h48"
      />
      <path
        fill="none"
        stroke="#22D3EE"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="14"
        d="M98 44v43a12 12 0 0 1-12 12H35"
      />
      <path
        fill="none"
        stroke="url(#brand-gradient)"
        strokeLinecap="round"
        strokeWidth="14"
        d="m22 84 68-68"
      />
    </svg>
    <span className="brand-copy">
      <span className="brand-name"><span>ZAYN</span> <span>LEVI</span></span>
      <span className="brand-tagline">TECHNOLOGIES PVT LTD</span>
    </span>
  </Link>
);

export default Brand;
