import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import path from "path";
import { promises as fs } from "fs";
import { withAuthResponse, withFlashResponse } from "@/lib/response";
import { StorageDisk } from "@/lib/StorageDisk";

export async function POST(req: NextRequest) {
    const formData = await req.formData();
    const file = formData.get("avatar") as File | null;
    const userId = formData.get("id_user") as string;

    if (!file) {
        return NextResponse.json({ message: "No file uploaded" }, { status: 400 });
    }

    // Cek user lama
    const existingUser = await db.user.findUnique({
        where: { id_user: Number(userId) },
        select: { avatar: true, email: true },
    });

    const { fileName, filePath } = await StorageDisk(file, "public/storage/avatar")

    try {
        const updatedUser = await db.user.update({
            where: { id_user: Number(userId) },
            data: { avatar: `avatar/${fileName}` },
        })

        // 3. Hapus file lama (jangan block proses utama kalau gagal)
        if (existingUser?.avatar) {
            const oldPath = path.join(
                process.cwd(),
                "public/storage/",
                existingUser.avatar
            );
            fs.unlink(oldPath).catch((err) =>
                console.warn("Failed to delete old avatar:", err)
            );
        }

        return withAuthResponse(
            { message: "Profile Updated" },
            (await updatedUser).email,
            { message: "Profile Updated", type: "success" }
        );
    } catch (err) {
        // rollback manual → hapus file baru kalau DB gagal
        await fs.unlink(filePath).catch(() => { });
        return withFlashResponse(
            "error", {
            type: 'error',
            message: "something went wrong"
        },
            500
        );
    }
}