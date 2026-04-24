import { Link } from "react-router-dom";
import "./PageLayout.css";

export default function PageLayout({ label, title, titleEm, children, backTo = "/" }) {
  return (
    <div className="page-wrapper">
      {/* Top breadcrumb bar */}
      <div className="page-breadcrumb">
        <Link to="/" className="breadcrumb-home">← Home</Link>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{label}</span>
      </div>

      {/* Page header */}
      <div className="page-header">
        <div className="page-header-label">{label}</div>
        <h1 className="page-header-title">
          {title} <em>{titleEm}</em>
        </h1>
        <div className="page-header-line" />
      </div>

      {/* Content */}
      <div className="page-content">
        {children}
      </div>
    </div>
  );
}