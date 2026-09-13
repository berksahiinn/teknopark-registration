"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [city, setCity] = useState("");
  const [interests, setInterests] = useState("");
  const [howHeard, setHowHeard] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(null);

    if (!name.trim() || !surname.trim() || !email.trim() || !phone.trim() || !birthDate.trim() || !city.trim()) {
      setStatus({ type: "error", message: "Lütfen zorunlu alanları doldurun." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: "error", message: "Geçerli bir email adresi girin." });
      return;
    }

    if (!/^[0-9\s()+-]+$/.test(phone)) {
      setStatus({ type: "error", message: "Telefon numarası sadece rakam içermeli." });
      return;
    }

    if (phone.replace(/\D/g, "").length < 10) {
      setStatus({ type: "error", message: "Telefon numarası en az 10 haneli olmalı." });
      return;
    }

    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age--;

    if (isNaN(age) || age < 13) {
      setStatus({ type: "error", message: "Geçerli bir doğum tarihi girin (13 yaş ve üzeri)." });
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/kayit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(), surname: surname.trim(), email: email.trim(),
          phone: phone.trim(), birthDate, city: city.trim(),
          interests: interests.trim(), howHeard,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Kayıt sırasında bir hata oluştu.");
      }

      setStatus({ type: "success", message: "Kaydınız alındı!" });
      setName(""); setSurname(""); setEmail(""); setPhone("");
      setBirthDate(""); setCity(""); setInterests(""); setHowHeard("");
    } catch (err) {
      setStatus({ type: "error", message: err.message || "Kayıt sırasında bir hata oluştu." });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={styles.page}>
      <main className={styles.card}>
        <h1 className={styles.title}>Kayıt Formu</h1>
        <p className={styles.subtitle}>Topluluğumuza katılmak için aşağıdaki formu doldurun.</p>

        {status && (
          <p className={status.type === "error" ? styles.error : styles.success}>{status.message}</p>
        )}

        {status?.type === "success" && (
          <Link href="/deneyim-alani" className={styles.nextLink}>Deneyim Alanına Git →</Link>
        )}

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <label className={styles.field}>
              <span>İsim</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className={styles.field}>
              <span>Soyad</span>
              <input type="text" value={surname} onChange={(e) => setSurname(e.target.value)} />
            </label>
            <label className={styles.field}>
              <span>Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label className={styles.field}>
              <span>Telefon</span>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </label>
            <label className={styles.field}>
              <span>Doğum Tarihi</span>
              <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
            </label>
            <label className={styles.field}>
              <span>Şehir</span>
              <input type="text" value={city} onChange={(e) => setCity(e.target.value)} />
            </label>
            <label className={`${styles.field} ${styles.fullWidth}`}>
              <span>İlgi Alanları (opsiyonel)</span>
              <input type="text" value={interests} onChange={(e) => setInterests(e.target.value)} placeholder="Örn: müzik, spor, teknoloji" />
            </label>
            <label className={`${styles.field} ${styles.fullWidth}`}>
              <span>Bizi Nereden Duydunuz (opsiyonel)</span>
              <select value={howHeard} onChange={(e) => setHowHeard(e.target.value)}>
                <option value="">Seçiniz</option>
                <option value="instagram">Instagram</option>
                <option value="arkadas">Arkadaş Tavsiyesi</option>
                <option value="etkinlik">Etkinlik</option>
                <option value="diger">Diğer</option>
              </select>
            </label>
          </div>

          <button type="submit" className={styles.submit} disabled={isSubmitting}>
            {isSubmitting ? "Gönderiliyor..." : "Gönder"}
          </button>
        </form>
      </main>
    </div>
  );
}