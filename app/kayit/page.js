"use client";


import { useState } from "react";
import { kayitOlustur } from "../../lib/actions";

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

    if (
      name.trim() === "" ||
      surname.trim() === "" ||
      email.trim() === "" ||
      phone.trim() === "" ||
      birthDate.trim() === "" ||
      city.trim() === ""
    ) {
      setStatus({ type: "error", message: "Lütfen zorunlu alanları doldurun." });
      return;
    }

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isValidEmail) {
      setStatus({ type: "error", message: "Geçerli bir email adresi girin." });
      return;
    }

    const hasOnlyValidPhoneChars = /^[0-9\s()+-]+$/.test(phone);
    if (!hasOnlyValidPhoneChars) {
      setStatus({ type: "error", message: "Telefon numarası sadece rakam içermeli." });
      return;
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      setStatus({ type: "error", message: "Telefon numarası en az 10 haneli olmalı." });
      return;
    }

    // Doğum tarihinden yaş hesaplama
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }

    if (isNaN(age) || age < 13) {
      setStatus({ type: "error", message: "Geçerli bir doğum tarihi girin (13 yaş ve üzeri)." });
      return;
    }

    setIsSubmitting(true);

    const result = await kayitOlustur({
      name,
      surname,
      email,
      phone,
      birthDate,
      city,
      interests,
      howHeard,
    });
  
    if (result.basari) {
      setStatus({ type: "success", message: result.mesaj });
      setName("");
      setSurname("");
      setEmail("");
      setPhone("");
      setBirthDate("");
      setCity("");
      setInterests("");
      setHowHeard("");
    } else {
      setStatus({ type: "error", message: result.mesaj });
    }
  
    setIsSubmitting(false);
  }

  return (
    <div>
      <h1>Kayıt Formu</h1>
      {status && (
        <p style={{ color: status.type === "error" ? "red" : "green" }}>
          {status.message}
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <div>
          <label>İsim: </label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div>
          <label>Soyad: </label>
          <input type="text" value={surname} onChange={(e) => setSurname(e.target.value)} />
        </div>

        <div>
          <label>Email: </label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div>
          <label>Telefon: </label>
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>

        <div>
          <label>Doğum Tarihi: </label>
          <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
        </div>

        <div>
          <label>Şehir: </label>
          <input type="text" value={city} onChange={(e) => setCity(e.target.value)} />
        </div>

        <div>
          <label>İlgi Alanları (opsiyonel): </label>
          <input
            type="text"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            placeholder="Örn: müzik, spor, teknoloji"
          />
        </div>

        <div>
          <label>Bizi Nereden Duydunuz (opsiyonel): </label>
          <select value={howHeard} onChange={(e) => setHowHeard(e.target.value)}>
            <option value="">Seçiniz</option>
            <option value="instagram">Instagram</option>
            <option value="arkadas">Arkadaş Tavsiyesi</option>
            <option value="etkinlik">Etkinlik</option>
            <option value="diger">Diğer</option>
          </select>
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Gönderiliyor..." : "Gönder"}
        </button>
      </form>
    </div>
  );
}