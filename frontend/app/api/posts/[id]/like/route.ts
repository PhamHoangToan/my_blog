import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params; 

  const backendUrl = `http://localhost:3000/posts/${id}/like`;

  try {
    const backendRes = await fetch(backendUrl, { method: "PATCH" });
    const text = await backendRes.text();
    let data;
    try { data = JSON.parse(text); } catch { data = text; }

    console.log("[/api/posts/[id]/like]", backendUrl, backendRes.status, data);

    if (!backendRes.ok) {
      return NextResponse.json(
        { error: "Backend error", details: data },
        { status: backendRes.status }
      );
    }

    return NextResponse.json(data, { status: backendRes.status });
  } catch (err) {
    console.error("Proxy error:", err);
    return NextResponse.json({ error: "Proxy failed" }, { status: 500 });
  }
}
