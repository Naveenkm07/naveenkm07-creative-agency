import { NextResponse } from "next/server";

import { contactSchema } from "@/lib/contact";

export async function POST(req: Request) {
  let data: unknown;

  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(data);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid fields",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Thanks — your message was received.",
    },
    { status: 200 }
  );
}
