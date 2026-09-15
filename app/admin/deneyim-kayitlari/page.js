import { supabase } from "../../../lib/supabaseClient";
import styles from "./page.module.css";
import CsvExportButton from "../CsvExportButton";
import AdminNav from "../AdminNav";

export const dynamic = "force-dynamic";

const csvColumns = [
  { key: "fullName", label: "Ad Soyad" },
  { key: "department", label: "Bölüm" },
  { key: "registeredAt", label: "Kayıt Zamanı" },
];

async function getEntries() {
  const { data, error } = await supabase
    .from("deneyim_alani")
    .select("id, full_name, department, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Admin deneyim kayıtları okuma hatası:", error);
    throw new Error("Deneyim kayıtları alınamadı.");
  }

  return data.map((entry) => ({
    id: entry.id,
    fullName: entry.full_name,
    department: entry.department,
    registeredAt: entry.created_at,
  }));
}

export default async function AdminDeneyimKayitlariPage() {
  const entries = await getEntries();

  return (
    <div className={styles.page}>
      <main className={styles.container}>
        <AdminNav active="/admin/deneyim-kayitlari" />
        <h1 className={styles.title}>Deneyim Alanı Kayıtları</h1>
        <p className={styles.count}>Toplam kayıt: {entries.length}</p>

        <CsvExportButton
          rows={entries}
          columns={csvColumns}
          filename="deneyim-alani-kayitlari.csv"
          className={styles.exportButton}
        />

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