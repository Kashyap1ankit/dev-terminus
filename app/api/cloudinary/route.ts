import { v2 as cloudinary } from "cloudinary";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest, res: NextResponse) {
  const body = await req.json();
  const { paramsToSign } = body;

  const apiSecret = process.env.NEXT_PUBLIC_CLOUDINARY_API_SECRET || "";

  try {
    const signature = cloudinary.utils.api_sign_request(
      paramsToSign,
      apiSecret
    );

    return NextResponse.json({ signature });
  } catch (error) {
    console.log(error);
    return NextResponse.json(error);
  }
}
