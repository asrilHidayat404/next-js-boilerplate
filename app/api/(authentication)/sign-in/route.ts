import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { serialize } from "cookie";
import db from "@/lib/db";
import { withAuthResponse } from "@/lib/response";



export async function POST(req: NextRequest) {

    const { email, password } = await req.json();
    const userDb = await db.user.findUnique({
        where: { email }
    })
    
    
    if(!userDb || !(await bcrypt.compare(password, userDb.password))) {
        const headers = new Headers();
        const flashCookie = serialize(
            "flash",
            JSON.stringify({ message: "Invalid credentials!", type: "error" }),
            { path: "/", maxAge: 5 }
        );
        headers.append("Set-Cookie", flashCookie);
    
        return new Response(JSON.stringify({ message: "Invalid credentials" }), { status: 401, headers });
    }

    // if (!secret) {
    //     throw new Error("ok")
    // }

    // // buat token
    // const token = jwt.sign({ email }, secret, { expiresIn: "1h" });

    // // simpan di cookei
    // const cookie = serialize("token", token, {
    //     httpOnly: true,
    //     secure: false,
    //     sameSite: "lax",
    //     path: "/",
    //     maxAge: 60 * 60
    // });

    // const flashCookie = serialize("flash", JSON.stringify({ message: "Login berhasil!", type: "success" }), {
    //     path: "/",
    //     maxAge: 5, // hanya 5 detik
    // });
    // const headers = new Headers();
    // headers.append("Set-Cookie", cookie);
    // headers.append("Set-Cookie", flashCookie);

    // return new Response(JSON.stringify({ message: "Login Success" }), {
    //     status: 200,
    //     headers
    // });
     return withAuthResponse(
    { message: "Login berhasil" },
    email,
    { message: "Login berhasil!", type: "success" }
  );
}