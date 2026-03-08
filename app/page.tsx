"use client";

import { useAppSelector } from "@/lib/hooks";
import { selectIsAuthenticated } from "@/lib/features/authSlice";
import DashboardPage from "./protected/dashboard-page";
import LoginPage from "./protected/login-page";

export default function Home() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  return isAuthenticated ? <DashboardPage /> : <LoginPage />;
}

