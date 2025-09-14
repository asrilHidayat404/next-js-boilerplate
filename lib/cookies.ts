import { serialize } from "cookie";

export function createAuthCookie(token: string, isProd: boolean) {
  return serialize("token", token, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60, // 1 jam
  });
}

export function createFlashCookie(message: string, type: "success" | "error") {
  return serialize("flash", JSON.stringify({ message, type }), {
    path: "/",
    maxAge: 30, // 5 detik
  });
}
