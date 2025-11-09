import prisma from "@/utils/PrismaVariable";
import { addWishType } from "@/utils/Types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as addWishType;
    await prisma.wish.create({
      data: {
        content: body.content
      },
    });
    return NextResponse.json(
      { message: "Comment Created Success" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Server Error: " + error },
      { status: 500 }
    );
  }
}