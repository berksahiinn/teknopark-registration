import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { supabase } from "../lib/supabaseClient.js";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function readJson(filename) {
  const contents = await readFile(path.join(projectRoot, "data", filename), "utf8");
  return JSON.parse(contents);
}

async function migrate() {
  const communityEntries = await readJson("kayitlar.json");
  const experienceEntries = await readJson("deneyim-kayitlari.json");

  if (communityEntries.length > 0) {
    const { error } = await supabase.from("topluluk_kayit").insert(
      communityEntries.map((entry) => ({
        name: entry.name,
        surname: entry.surname,
        email: entry.email,
        phone: entry.phone,
        birth_date: entry.birthDate,
        city: entry.city,
        interests: entry.interests || null,
        how_heard: entry.howHeard || null,
      })),
    );

    if (error) throw new Error(`topluluk_kayit migration failed: ${error.message}`);
  }

  if (experienceEntries.length > 0) {
    const { error } = await supabase.from("deneyim_alani").insert(
      experienceEntries.map((entry) => ({
        full_name: entry.fullName,
        department: entry.department,
        created_at: entry.registeredAt,
      })),
    );

    if (error) throw new Error(`deneyim_alani migration failed: ${error.message}`);
  }

  console.log(
    `Migrated ${communityEntries.length} community and ${experienceEntries.length} experience records.`,
  );
}

migrate().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});