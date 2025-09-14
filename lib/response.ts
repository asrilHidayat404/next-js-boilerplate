import jwt from "jsonwebtoken";
import { createAuthCookie, createFlashCookie } from "./cookies";
import { serialize } from "cookie";


const secret = process.env.JWT_SECRET!;

export function withAuthResponse(data: any, email: string, flashMsg?: { message: string, type: "success" | "error" }) {
  // generate token
  const token = jwt.sign({ email }, secret, { expiresIn: "1h" });

  const headers = new Headers();
  headers.append("Set-Cookie", createAuthCookie(token, process.env.NODE_ENV === "production"));

  if (flashMsg) {
    headers.append("Set-Cookie", createFlashCookie(flashMsg.message, flashMsg.type));
  }

  return new Response(JSON.stringify(data), { status: 200, headers });
}




export function withFlashResponse(
  data: any,
  flash: { message: string; type: "success" | "error" | "warning" | "info" },
  status: number = 200
) {
  const flashCookie = serialize("flash", JSON.stringify(flash), {
    path: "/",
    maxAge: 30, // hanya sebentar
  });

  const headers = new Headers();
  headers.append("Set-Cookie", flashCookie);

  return new Response(JSON.stringify(data), {
    status,
    headers,
  });
}
