import { Navigate } from "react-router-dom";

const GuestRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  if (isLoggedIn) {
    return <Navigate to="/order" replace />;
  }

  return children;
};

export default GuestRoute;
