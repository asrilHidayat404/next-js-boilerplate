"use server"
// action/AuthUser.ts
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET(res: NextResponse) {
    const token = (await cookies()).get("token")?.value;
    if (!token) return null;
    try {

        const secret = new TextEncoder().encode(process.env.JWT_SECRET);
        const { payload } = await jwtVerify(token, secret); // payload berisi { username, iat, exp }
        const email = payload?.email;

        if (typeof email !== "string") {
            return NextResponse.json({ message: "Invalid token payload" }, { status: 400 });
        }
        const user = await db.user.findUnique({
            where: { email },
            select: {
                id_user: true,
                email: true,
                avatar: true,
                full_name: true,
                role_id: true,
                role: {
                    select: {
                        role_name: true
                    }
                }
            }
        });




        return NextResponse.json({ message: "Authenticated", user });
    } catch (err) {
        return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
    }


}