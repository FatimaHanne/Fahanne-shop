import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, allowedRoles }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user || !allowedRoles.includes(user.role)) {
    // Si utilisateur non connecté ou rôle non autorisé → redirection vers l'accueil
    return <Navigate to="/" replace />;
  }

  return children; // Sinon, affiche le composant
};

export default PrivateRoute;
