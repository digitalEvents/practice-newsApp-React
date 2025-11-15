import React from "react";
import { Navigate } from "react-router-dom";

interface Props {
    allowedRoles: string[];
    children: React.ReactNode;
}

const ProtectedRoute: React.FC<Props> = ({ allowedRoles, children }) => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const role = user?.role;

    if (!role || !allowedRoles.includes(role)) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;
