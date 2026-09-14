import { NextResponse } from "next/server";
import { supabase } from "../../../lib/supabaseClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek gövdesi." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const surname = (body.surname || "").trim();
  const email = (body.email || "").trim();
  const phone = (body.phone || "").trim();
  const birthDate = (body.birthDate || "").trim();
  const city = (body.city || "").trim();
  const interests = (body.interests || "").trim();
  const howHeard = (body.howHeard || "").trim();

  if (!name || !surname || !email || !phone || !birthDate || !city) {
    return NextResponse.json({ error: "Lütfen zorunlu alanları doldurun." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Geçerli bir email adresi girin." }, { status: 400 });
  }

  const { error } = await supabase.from("topluluk_kayit").insert({
    name,
    surname,
    email,
    phone,
    birth_date: birthDate,
    city,
    interests: interests || null,
    how_heard: howHeard || null,
  });

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json(
        { error: "Bu e-posta adresiyle zaten kayıt oluşturulmuş." },
        { status: 409 },
      );
    }

    console.error("Topluluk kayıt hatası:", error);
    return NextResponse.json({ error: "Kayıt sırasında bir hata oluştu." }, { status: 500 });
  }

  const response = NextResponse.json({ success: true }, { status: 201 });
  response.cookies.set("tp_kayit", "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  return response;
}