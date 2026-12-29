import { Link } from "react-router-dom";

const AuthLayout = ({ title, subtitle, children, footerText, linkText, linkTo }) => {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-heading">
          <h1>Task Tracker</h1>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>

        {children}

        <div className="auth-footer">
          {footerText}{" "}
          <Link to={linkTo}>{linkText}</Link>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;