"use client";

import { useState } from "react";
import styles from "./page.module.css";

const INSTAGRAM_URL = "https://www.instagram.com/teknoparkizmirgo/";

export default function ExperienceForm() {
  const [fullName, setFullName] = useState("");
  const [department, setDepartment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !department.trim()) {
      setError("Lütfen ad soyad ve bölüm alanlarını doldurun.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/deneyim-kayit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: fullName.trim(), department: department.trim() }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Kayıt sırasında bir hata oluştu.");
      }

      window.location.href = INSTAGRAM_URL;
    } catch (err) {
      setError(err.message || "Kayıt sırasında bir hata oluştu.");
      setIsSubmitting(false);
    }
  }

  return (
    <div className={styles.page}>
      <main className={styles.card}>
        <h1 className={styles.title}>Deneyim Alanı Kaydı</h1>
        <p className={styles.subtitle}>
          Deneyim alanına giriş yapabilmek için ad soyad ve bölüm bilgilerinizi girin.
          Kayıt tamamlandığında Instagram sayfamıza yönlendirileceksiniz.
        </p>

        {error && <p className={styles.error}>{error}</p>}

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}>
            <span>Ad Soyad</span>
            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Adınız Soyadınız" required />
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