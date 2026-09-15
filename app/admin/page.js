import styles from "./deneyim-kayitlari/page.module.css";
import AdminNav from "./AdminNav";

export const dynamic = "force-dynamic";

export default function AdminHomePage() {
  return (
    <div className={styles.page}>
      <main className={styles.container}>
        <AdminNav active="/admin" />
        <h1 className={styles.title}>Admin Paneli</h1>
        <p className={styles.count}>Kayıt listelerine göz atmak için yukarıdaki menüyü kullanın.</p>
      </main>
    </div>
  );
}
