import { supabase } from "../../../lib/supabaseClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const { data, error } = await supabase
    .from("deneyim_alani")
    .select("id, full_name, department, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Deneyim kayıtları okuma hatası:", error);
    return Response.json({ error: "Kayıtlar alınırken bir hata oluştu." }, { status: 500 });
  }

  const entries = data.map((entry) => ({
    id: entry.id,
    fullName: entry.full_name,
    department: entry.department,
    registeredAt: entry.created_at,
  }));

  return Response.json({ entries });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const fullName = (body.fullName || "").trim();
  const department = (body.department || "").trim();

  if (!fullName || !department) {
    return Response.json({ error: "Ad soyad ve bölüm zorunludur." }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("deneyim_alani")
    .insert({ full_name: fullName, department })
    .select("id, full_name, department, created_at")
    .single();

  if (error) {
    console.error("Deneyim kayıt hatası:", error);
    return Response.json({ error: "Kayıt sırasında bir hata oluştu." }, { status: 500 });
  }

  const newEntry = {
    id: data.id,
    fullName: data.full_name,
    department: data.department,
    registeredAt: data.created_at,
  };

  return Response.json({ success: true, entry: newEntry }, { status: 201 });
}