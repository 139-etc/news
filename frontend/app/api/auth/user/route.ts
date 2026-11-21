import { NextRequest, NextResponse } from "next/server"
import { jwtDecode } from "jwt-decode"

type JwtPayload = {
  sub: string;
  role: string;
  iat: number;
  exp: number;
};

export async function GET(req: NextRequest) {
  const token = req.cookies.get("accessToken")?.value;

  if (!token) {
    return NextResponse.json(
      { message: "認証情報がありません" },
      { status: 401 }
    );
  }

  try {
    const payload = jwtDecode<JwtPayload>(token);

    if (!payload.exp || payload.exp * 1000 < Date.now()) {
      return NextResponse.json(
        { message: "認証情報が有効期限切れです" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      userId: payload.sub,
      role: payload.role
    });

  } catch {
    return NextResponse.json(
      { message: "エラーが発生しました" },
      { status: 401 }
    );
  }
}
