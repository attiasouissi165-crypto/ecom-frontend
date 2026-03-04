import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Cookies from "js-cookie";

const ProtectedRoute = ({ children }) => {
  const { token } = useSelector((state) => state.auth);
  const cookieToken = Cookies.get("accessToken");

  if (!token && !cookieToken) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;