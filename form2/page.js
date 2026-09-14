"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setdepartment] = useState("");
  const [grade, setgrade] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (
      name.trim() === "" ||
      email.trim() === "" ||
      phone.trim() === "" ||
      department.trim() === "" ||
      grade === ""
    ) {
      setStatus({ type: "error", message: "Lütfen tüm alanları doldurun." });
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

    setIsSubmitting(true);

    setTimeout(() => {
      setStatus({ type: "success", message: "Kaydınız alındı! Instagram'a yönlendiriliyorsunuz..." });

      setTimeout(() => {
        window.location.href = "https://instagram.com/teknoparkizmirgo";
      }, 1000);

    }, 1500);
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-6 text-center">
      <h1 className="text-2xl font-bold mb-6">Deneyim Alanı Kayıt Formu</h1>
      {status && (
        <p style={{ color: status.type === "error" ? "red" : "green" }} className="mb-4">
          {status.message}
        </p>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="İsim Soyisim"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 rounded-md p-2"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-300 rounded-md p-2"
        />
        <input
          type="tel"
          placeholder="Telefon"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border border-gray-300 rounded-md p-2"
        />
        <input
          type="text"
          placeholder="Bölüm"
          value={department}
          onChange={(e) => setdepartment(e.target.value)}
          className="border border-gray-300 rounded-md p-2"
        />
        <select
          value={grade}
          onChange={(e) => setgrade(e.target.value)}
          className="border border-gray-300 rounded-md p-2 text-gray-700"
        >
          <option value="">Sınıfınızı seçin</option>
          <option value="Hazırlık">Hazırlık</option>
          <option value="1">1. Sınıf</option>
          <option value="2">2. Sınıf</option>
          <option value="3">3. Sınıf</option>
          <option value="4">4. Sınıf</option>
          <option value="Lisansüstü">Lisansüstü</option>
        </select>
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-black text-white rounded-md p-2 cursor-pointer hover:bg-gray-800 disabled:opacity-50"
        >
          {isSubmitting ? "Gönderiliyor..." : "Gönder"}
        </button>
      </form>
    </div>
  );
}
