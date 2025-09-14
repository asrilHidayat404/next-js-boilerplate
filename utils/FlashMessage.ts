"use client";
import Swal from "sweetalert2";
import { useEffect } from "react";
import { useFlashMessage } from "@/hooks/useFlashMessage";
import { useTheme } from "@/hooks/useTheme";

export const FlashMessage = () => {
  const flash = useFlashMessage();
  const { theme } = useTheme();

  useEffect(() => {
    if (!flash) return;

    Swal.fire({
      toast: true,
      position: "top-end",
      icon: flash.type,
      title: flash.message,
      showConfirmButton: false,
      timer: 4000,
      timerProgressBar: true,
      // Sesuaikan warna dengan tema ShadCN
      background: theme === "dark" ? "#1C1C1E" : "#FFF", // dark/light bg
      color: theme === "dark" ? "#F9FAFB" : "#111827",   // dark/light text
      iconColor:
        flash.type === "success"
          ? "#22C55E"
          : flash.type === "error"
          ? "#EF4444"
          : "#3B82F6", // info
    });
  }, [flash?.key]);

  return null;
};
