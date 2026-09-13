import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "kayitlar.json");

async function readEntries() {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function writeEntries(entries) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(entries, null, 2), "utf-8");
}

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

  const entries = await readEntries();

  const newEntry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    name, surname, email, phone, birthDate, city, interests, howHeard,
    registeredAt: new Date().toISOString(),
  };

  entries.push(newEntry);
  await writeEntries(entries);

  const response = NextResponse.json({ success: true }, { status: 201 });
  response.cookies.set("tp_kayit", "1", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });

  return response;
}