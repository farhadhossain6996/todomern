import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";

const hasSession = () => {
  try {
    const raw = localStorage.getItem("user");
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    const source = parsed?.others || parsed?.user || parsed;
    return Boolean(source?._id || source?.id || source?.email);
  } catch {
    return false;
  }
};

const ProtectedRoute = () => {
  const [isAuth, setIsAuth] = useState(() => hasSession());

  useEffect(() => {
    const sync = () => setIsAuth(hasSession());
    window.addEventListener("storage", sync);
    window.addEventListener("auth-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("auth-change", sync);
    };
  }, []);

  return isAuth ? <Outlet /> : <Navigate to="/signIn" replace />;
};

export default ProtectedRoute;