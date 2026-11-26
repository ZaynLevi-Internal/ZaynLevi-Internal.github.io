import { Link } from "react-router-dom";

const Brand = ({ footer = false }) => (
  <Link
    to="/"
    aria-label="Zayn Levi Technologies home"
    className={`brand-lockup ${footer ? "brand-lockup-footer" : ""}`}
  >
    <img className="brand-mark" src="/images/z.png" alt="" />
    <span className="brand-copy">
      <span className="brand-name">Zayn Levi Technologies</span>
    </span>
  </Link>
);

export default Brand;
