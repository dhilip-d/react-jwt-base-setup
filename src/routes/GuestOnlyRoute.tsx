import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

const GuestOnlyRoute = ({ children }: Props) => {
  return isAuthenticated() ? <Navigate to="/" replace /> : <>{children}</>;
};

export default GuestOnlyRoute;
