import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "deneyim-kayitlari.json");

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

export async function GET() {
  const entries = await readEntries();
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

  const entries = await readEntries();
  const newEntry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    fullName, department,
    registeredAt: new Date().toISOString(),
  };

  entries.push(newEntry);
  await writeEntries(entries);

  return Response.json({ success: true, entry: newEntry }, { status: 201 });
}