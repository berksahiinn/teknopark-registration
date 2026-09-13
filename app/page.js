import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        
        <div className={styles.intro}>
          <h1>
            Topluluk Projesine Hoş Geldiniz
          </h1>
          <p>
            Yeni üyeler için kayıt ve deneyim platformu. Başlamak için ilgili formu seçin.
          </p>
        </div>

        <div className={styles.ctas}>
          {/* Next.js'te sayfa içi yönlendirmeler için <a> yerine <Link> kullanılır */}
          <Link
            className={styles.primary}
            href="/kayit" 
          >
            Kayıt Formuna Git
          </Link>
          
          <Link
            className={styles.secondary}
            href="/deneyim-alani"
          >
            Deneyim Alanı
          </Link>
        </div>
      </main>
    </div>
  );
}