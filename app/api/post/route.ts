import db from "@/lib/db";
import { withAuthResponse, withFlashResponse } from "@/lib/response";
import { StorageDisk } from "@/lib/StorageDisk";
import { promises as fs } from "fs";

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const formData = await req.formData();

    const title = formData.get("title") as string | null;
    const content = formData.get("content") as string | null;
    const file = formData.get("image") as File | null;

    // tampilkan semua info di console

    if (!file || !title?.trim() || !content?.trim()) {
        return NextResponse.json({ message: "Title, content, or image missing" }, { status: 400 });
    }


    const { fileName, filePath } = await StorageDisk(file, "public/storage/post")

    try {
        await db.post.create({
            data: {
                title,
                content,
                image: `post/${fileName}`
            }
        });

        return withFlashResponse("success", {
            type: "success",
            message: "Post Created"
        },
            200)
    } catch (err) {
        // hapus file baru kalau DB gagal
        await fs.unlink(filePath).catch(() => { });
        throw err;
    }

}