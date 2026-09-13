import { promises as fs } from "fs";
import path from "path";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

const DATA_FILE = path.join(process.cwd(), "data", "deneyim-kayitlari.json");

async function getEntries() {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

export default async function AdminDeneyimKayitlariPage() {
  const entries = await getEntries();

  return (
    <div className={styles.page}>
      <main className={styles.container}>
        <h1 className={styles.title}>Deneyim Alanı Kayıtları</h1>
        <p className={styles.count}>Toplam kayıt: {entries.length}</p>

        {entries.length === 0 ? (
          <p className={styles.empty}>Henüz kayıt yok.</p>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr><th>#</th><th>Ad Soyad</th><th>Bölüm</th><th>Kayıt Zamanı</th></tr>
              </thead>
              <tbody>
                {entries.map((entry, index) => (
                  <tr key={entry.id}>
                    <td>{index + 1}</td>
                    <td>{entry.fullName}</td>
                    <td>{entry.department}</td>
                    <td>{new Date(entry.registeredAt).toLocaleString("tr-TR")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}