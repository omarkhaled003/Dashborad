import { NextRequest, NextResponse } from "next/server";

const DEMO_EMAIL = "admin@example.com";
const DEMO_PASSWORD = "password123";

export async function POST(req: NextRequest) {
  const { email, password } = (await req.json()) as {
    email?: string;
    password?: string;
  };

  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
    return NextResponse.json({
      user: {
        name: "Demo Admin",
        email
      },
      token: "mock-demo-token"
    });
  }

  return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
}

