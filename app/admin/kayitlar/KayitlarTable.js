"use client";

import { useMemo, useState } from "react";
import styles from "../deneyim-kayitlari/page.module.css";

export default function KayitlarTable({ entries }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter((entry) =>
      [entry.name, entry.surname, entry.email, entry.phone, entry.city, entry.school, entry.department, entry.profession]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(q)),
    );
  }, [entries, query]);

  return (
    <>
      <input
        type="search"
        placeholder="Ada, email, şehir veya bölüme göre ara..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className={styles.searchInput}
      />

      {filtered.length === 0 ? (
        <p className={styles.empty}>Aramanızla eşleşen kayıt bulunamadı.</p>
      ) : (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>#</th>
                <th>Ad Soyad</th>
                <th>İletişim</th>
                <th>Doğum Tarihi</th>
                <th>Şehir</th>
                <th>Öğrenci</th>
                <th>Okul / Bölüm / Sınıf</th>
                <th>Meslek</th>
                <th>Nereden Duydu</th>
                <th>Kayıt Zamanı</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((entry, index) => (
                <tr key={entry.id}>
                  <td>{index + 1}</td>
                  <td>{entry.name} {entry.surname}</td>
                  <td>
                    <a href={`mailto:${entry.email}`}>{entry.email}</a>
                    <br />
                    <a href={`tel:${entry.phone}`}>{entry.phone}</a>
                  </td>
                  <td>{entry.birthDate}</td>
                  <td>{entry.city}</td>
                  <td>
                    {entry.isStudent === null ? (
                      "-"
                    ) : (
                      <span className={`${styles.badge} ${entry.isStudent ? styles.badgeYes : styles.badgeNo}`}>
                        {entry.isStudent ? "Evet" : "Hayır"}
                      </span>
                    )}
                  </td>
                  <td>{[entry.school, entry.department, entry.grade].filter(Boolean).join(" / ") || "-"}</td>
                  <td>{entry.profession || "-"}</td>
                  <td>{entry.howHeard || "-"}</td>
                  <td>{new Date(entry.registeredAt).toLocaleString("tr-TR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
