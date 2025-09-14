import { withFlashResponse } from "@/lib/response";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
    return withFlashResponse("Ok", {
        type: 'warning',
        message: "Halo ha",

    },
        200)
}