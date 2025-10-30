import { useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const RoutCheck = ({ children }) => {
  const { islogin } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const allowedRoutesForGuests = ["/", "/login","/admin"];
    const currentPath = location.pathname;

    if (!islogin && !allowedRoutesForGuests.includes(currentPath)) {
      navigate("/");
    }
  }, [islogin, location, navigate]);

  // Render null if not allowed, otherwise show children
  const allowedRoutesForGuests = ["/", "/login"];
  if (!islogin && !allowedRoutesForGuests.includes(location.pathname)) {
    return null;
  }

  return <>{children}</>;
};

export default RoutCheck;
