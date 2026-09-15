import Image from "next/image";
import Link from "next/link";
import logo from "./logo.png";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.brand}>
          <Image
            className={styles.logo}
            src={logo}
            alt="Teknopark İzmir logosu"
            priority
          />
          <div className={styles.brandText}>
            <span className={styles.brandName}>Teknopark İzmir</span>
            <span className={styles.brandTagline}>Tech Together</span>
          </div>
        </div>

        <div className={styles.ctas}>
          {/* Sadece ana kayıt formu butonu kalıyor */}
          <Link className={styles.primary} href="/kayit">
            Kayıt Formuna Git
          </Link>
        </div>
      </main>
    </div>
  );
}