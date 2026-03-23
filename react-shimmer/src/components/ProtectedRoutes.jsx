import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';

export default function ProtectedRoutes() {
  const isAuthenticated = true;

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
}
