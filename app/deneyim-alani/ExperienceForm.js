"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import { deneyimKaydiOlustur } from "../../lib/registrationActions";

const INSTAGRAM_URL = "https://www.instagram.com/teknoparkizmirgo/";

export default function ExperienceForm() {
  const [fullName, setFullName] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
  
    if (!fullName.trim() || !department.trim() || !email.trim()) {
      setError("Lütfen ad soyad, bölüm ve email alanlarını doldurun.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Lütfen geçerli bir email adresi girin.");
      return;
    }
  
    setIsSubmitting(true);
  
    const result = await deneyimKaydiOlustur({
      fullName: fullName.trim(),
      department: department.trim(),
      email: email.trim(),
    });
  
    if (!result.basari) {
      setError(result.mesaj);
      setIsSubmitting(false);
      return;
    }
  
    window.location.href = INSTAGRAM_URL;
  }
  

  return (
    <div className={styles.page}>
      <main className={styles.card}>
        <Link href="/" className={styles.backButton} aria-label="Ana sayfaya dön">←</Link>
        <h1 className={styles.title}>Deneyim Alanı Kaydı</h1>
        <p className={styles.subtitle}>
          Deneyim alanına giriş yapabilmek için ad soyad ve bölüm bilgilerinizi girin.
          Kayıt tamamlandığında Instagram sayfamıza yönlendirileceksiniz.
        </p>

        {error && <p className={styles.error}>{error}</p>}
        {error.includes("kayıt formunu doldurmalısınız") && (
          <Link href="/kayit" className={styles.errorLink}>Kayıt Formuna Git →</Link>
        )}

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}>
            <span>Ad Soyad</span>
            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Adınız Soyadınız" required />
          </label>
          <label className={styles.field}>
            <span>Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Kayıt formunda kullandığınız email" required />
          </label>
          <label className={styles.field}>
            <span>Bölüm</span>
            <input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Örn: Bilgisayar Mühendisliği" required />
          </label>
          <button type="submit" className={styles.submit} disabled={isSubmitting}>
            {isSubmitting ? "Kaydediliyor..." : "Kaydol ve Devam Et"}
          </button>
        </form>
      </main>
    </div>
  );
}