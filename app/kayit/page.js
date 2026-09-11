"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [status, setStatus] = useState(null);

  function handleSubmit(e) {
  e.preventDefault();

  if (name.trim() === "" || email.trim() === "" || phone.trim() === "") {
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
    setStatus({ type: "success", message: "Kaydınız alındı!" });
    setName("");
    setEmail("");
    setPhone("");
    setIsSubmitting(false);
  }, 1500);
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
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label>Email: </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label>Telefon: </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <button type="submit" disabled={isSubmitting}>
  {isSubmitting ? "Gönderiliyor..." : "Gönder"}
</button>
      </form>
    </div>
  );
}
