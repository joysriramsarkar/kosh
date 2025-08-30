"use client";

import { AuthContext } from "@/components/auth-provider";
import { useContext } from "react";

export const useAuth = () => {
  return useContext(AuthContext);
};
