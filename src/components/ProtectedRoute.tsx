import React, { type JSX } from "react";
import { Navigate } from "react-router-dom";

interface Props {
    children: JSX.Element;
    allowedRoles?: string[];
}

/**
 * - Checks token presence for auth.
 * - If allowedRoles provided, checks role in localStorage.
 * - Redirects to /login if no token, or shows access denied.
 */
const ProtectedRoute: React.FC<Props> = ({ children, allowedRoles }) => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) return <Navigate to="/login" replace />;

    if (allowedRoles && !allowedRoles.includes(role || "")) {
        return <div style={{ padding: 20 }}>Access denied — insufficient permissions.</div>;
    }

    return children;
};

export default ProtectedRoute;
