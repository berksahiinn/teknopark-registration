import Link from "next/link";
import { cookies } from "next/headers";
import ExperienceForm from "./ExperienceForm";
import styles from "./page.module.css";

export default async function ExperienceAreaPage() {
  const cookieStore = await cookies();
  const hasRegistered = cookieStore.get("tp_kayit")?.value === "1";

  if (!hasRegistered) {
    return (
      <div className={styles.page}>
        <main className={styles.card}>
          <h1 className={styles.title}>Önce Kayıt Olmalısınız</h1>
          <p className={styles.subtitle}>
            Deneyim alanına giriş yapabilmek için önce kayıt formunu doldurmanız gerekiyor.
          </p>
          <Link href="/kayit" className={styles.linkButton}>Kayıt Formuna Git</Link>
        </main>
      </div>
    );
  }

  return <ExperienceForm />;
}