import { supabase } from "../../../lib/supabaseClient";
import styles from "../deneyim-kayitlari/page.module.css";
import CsvExportButton from "../CsvExportButton";
import AdminNav from "../AdminNav";
import KayitlarTable from "./KayitlarTable";

export const dynamic = "force-dynamic";

async function getEntries() {
  const { data, error } = await supabase
    .from("topluluk_kayit")
    .select(
      "id, name, surname, email, phone, birth_date, city, is_student, school, department, grade, profession, how_heard, created_at",
    )
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Admin topluluk kayıtları okuma hatası:", error);
    throw new Error("Topluluk kayıtları alınamadı.");
  }

  return data.map((entry) => ({
    id: entry.id,
    name: entry.name,
    surname: entry.surname,
    email: entry.email,
    phone: entry.phone,
    birthDate: entry.birth_date,
    city: entry.city,
    isStudent: entry.is_student,
    school: entry.school,
    department: entry.department,
    grade: entry.grade,
    profession: entry.profession,
    howHeard: entry.how_heard,
    registeredAt: entry.created_at,
  }));
}

const csvColumns = [
  { key: "name", label: "Ad" },
  { key: "surname", label: "Soyad" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Telefon" },
  { key: "birthDate", label: "Doğum Tarihi" },
  { key: "city", label: "Şehir" },
  { key: "isStudent", label: "Öğrenci mi" },
  { key: "school", label: "Okul" },
  { key: "department", label: "Bölüm" },
  { key: "grade", label: "Sınıf" },
  { key: "profession", label: "Meslek" },
  { key: "howHeard", label: "Nereden Duydu" },
  { key: "registeredAt", label: "Kayıt Zamanı" },
];

export default async function AdminKayitlarPage() {
  const entries = await getEntries();

  return (
    <div className={styles.page}>
      <main className={styles.container}>
        <AdminNav active="/admin/kayitlar" />
        <h1 className={styles.title}>Topluluk Kayıtları</h1>
        <p className={styles.count}>Toplam kayıt: {entries.length}</p>

        <CsvExportButton
          rows={entries}
          columns={csvColumns}
          filename="topluluk-kayitlari.csv"
          className={styles.exportButton}
        />

        {entries.length === 0 ? (
          <p className={styles.empty}>Henüz kayıt yok.</p>
        ) : (
          <KayitlarTable entries={entries} />
        )}
      </main>
    </div>
  );
}
