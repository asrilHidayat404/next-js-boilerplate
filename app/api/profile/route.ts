import db from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import { UpdateProfileSchema } from "@/validated/profile/schema";
import { withAuthResponse, withFlashResponse } from "@/lib/response";


export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    // ✅ validasi format & struktur
    const data = UpdateProfileSchema.parse(body);

    // ✅ validasi business rule
    const existing = await db.user.findFirst({
      where: { email: data.email, NOT: { id_user: data.id_user } },
    });
    if (existing) {
      return NextResponse.json({ message: "Email sudah dipakai" }, { status: 422 });
    }

    const updatedUser = await db.user.update({
      where: { id_user: data.id_user },
      data: { full_name: data.full_name, email: data.email },
    });
    return withAuthResponse(
      { message: "Profile Updated" },
      updatedUser.email,
      { message: "Profile Updated", type: "success" }
    );

  } catch (error: any) {
    withFlashResponse("Failed to update profile", {type: "error", message: "Failed to update profile"}, 500);
  }
}
