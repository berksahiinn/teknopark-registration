"use client";

import { isValidPhoneNumber } from "libphonenumber-js";
import { customList } from "country-codes-list";
import { useState } from "react";
import { kayitOlustur } from "../../lib/registrationActions";
import Link from "next/link";
import styles from "./page.module.css";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [city, setCity] = useState("");
  const [howHeard, setHowHeard] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [countryCode, setCountryCode] = useState("TR");
  const countryCodes = customList(
    "countryCode",
    "{countryNameEn} (+{countryCallingCode})"
  );
  const turkishUniversities = [
  "Abant İzzet Baysal Üniversitesi",
  "Abdullah Gül Üniversitesi",
  "Acıbadem Üniversitesi",
  "Adana Bilim ve Teknoloji Üniversitesi",
  "Adıyaman Üniversitesi",
  "Adnan Menderes Üniversitesi",
  "Afyon Kocatepe Üniversitesi",
  "Ağrı İbrahim Çeçen Üniversitesi",
  "Ahi Evran Üniversitesi",
  "Akdeniz Üniversitesi",
  "Aksaray Üniversitesi",
  "Amasya Üniversitesi",
  "Anadolu Üniversitesi",
  "Ankara Üniversitesi",
  "Ankara Sosyal Bilimler Üniversitesi",
  "Ardahan Üniversitesi",
  "Artvin Çoruh Üniversitesi",
  "Atatürk Üniversitesi",
  "Atılım Üniversitesi",
  "Avrasya Üniversitesi",
  "Bahçeşehir Üniversitesi",
  "Balıkesir Üniversitesi",
  "Bartın Üniversitesi",
  "Başkent Üniversitesi",
  "Batman Üniversitesi",
  "Bayburt Üniversitesi",
  "Beykent Üniversitesi",
  "Bezm-i Alem Vakıf Üniversitesi",
  "Bilecik Şeyh Edebali Üniversitesi",
  "Bingöl Üniversitesi",
  "Bitlis Eren Üniversitesi",
  "Boğaziçi Üniversitesi",
  "Bozok Üniversitesi",
  "Bursa Orhangazi Üniversitesi",
  "Bursa Teknik Üniversitesi",
  "Bülent Ecevit Üniversitesi",
  "Canik Başarı Üniversitesi",
  "Celal Bayar Üniversitesi",
  "Cumhuriyet Üniversitesi",
  "Çağ Üniversitesi",
  "Çanakkale Onsekiz Mart Üniversitesi",
  "Çankaya Üniversitesi",
  "Çankırı Karatekin Üniversitesi",
  "Çukurova Üniversitesi",
  "Dicle Üniversitesi",
  "Doğuş Üniversitesi",
  "Dokuz Eylül Üniversitesi",
  "Dumlupınar Üniversitesi",
  "Düzce Üniversitesi",
  "Ege Üniversitesi",
  "Erciyes Üniversitesi",
  "Erzincan Üniversitesi",
  "Erzurum Teknik Üniversitesi",
  "Eskişehir Osmangazi Üniversitesi",
  "Fatih Sultan Mehmet Vakıf Üniversitesi",
  "Fırat Üniversitesi",
  "Galatasaray Üniversitesi",
  "Gazi Üniversitesi",
  "Gaziantep Üniversitesi",
  "Gaziosmanpaşa Üniversitesi",
  "Gebze Teknik Üniversitesi",
  "Gedik Üniversitesi",
  "Giresun Üniversitesi",
  "Gümüşhane Üniversitesi",
  "Hacettepe Üniversitesi",
  "Hakkari Üniversitesi",
  "Haliç Üniversitesi",
  "Harran Üniversitesi",
  "Hasan Kalyoncu Üniversitesi",
  "Hitit Üniversitesi",
  "Iğdır Üniversitesi",
  "Işık Üniversitesi",
  "İhsan Doğramacı Bilkent Üniversitesi",
  "İnönü Üniversitesi",
  "İstanbul Arel Üniversitesi",
  "İstanbul Aydın Üniversitesi",
  "İstanbul Bilgi Üniversitesi",
  "İstanbul Bilim Üniversitesi",
  "İstanbul Esenyurt Üniversitesi",
  "İstanbul Gelişim Üniversitesi",
  "İstanbul Kültür Üniversitesi",
  "İstanbul Medeniyet Üniversitesi",
  "İstanbul Medipol Üniversitesi",
  "İstanbul Sabahattin Zaim Üniversitesi",
  "İstanbul Teknik Üniversitesi",
  "İstanbul Ticaret Üniversitesi",
  "İstanbul Üniversitesi",
  "İstanbul Üniversitesi-Cerrahpaşa",
  "İzmir Ekonomi Üniversitesi",
  "İzmir Katip Çelebi Üniversitesi",
  "İzmir Yüksek Teknoloji Enstitüsü",
  "Kadir Has Üniversitesi",
  "Kafkas Üniversitesi",
  "Kahramanmaraş Sütçü İmam Üniversitesi",
  "Karabük Üniversitesi",
  "Karadeniz Teknik Üniversitesi",
  "Karamanoğlu Mehmetbey Üniversitesi",
  "Kastamonu Üniversitesi",
  "Kırıkkale Üniversitesi",
  "Kırklareli Üniversitesi",
  "Kilis 7 Aralık Üniversitesi",
  "Kocaeli Üniversitesi",
  "Koç Üniversitesi",
  "KTO Karatay Üniversitesi",
  "Maltepe Üniversitesi",
  "Mardin Artuklu Üniversitesi",
  "Marmara Üniversitesi",
  "MEF Üniversitesi",
  "Mehmet Akif Ersoy Üniversitesi",
  "Mersin Üniversitesi",
  "Mimar Sinan Güzel Sanatlar Üniversitesi",
  "Muğla Sıtkı Koçman Üniversitesi",
  "Mustafa Kemal Üniversitesi",
  "Muş Alparslan Üniversitesi",
  "Namık Kemal Üniversitesi",
  "Necmettin Erbakan Üniversitesi",
  "Nevşehir Hacı Bektaş Veli Üniversitesi",
  "Niğde Üniversitesi",
  "Nişantaşı Üniversitesi",
  "Nuh Naci Yazgan Üniversitesi",
  "Okan Üniversitesi",
  "Ondokuz Mayıs Üniversitesi",
  "Ordu Üniversitesi",
  "Orta Doğu Teknik Üniversitesi",
  "Osmaniye Korkut Ata Üniversitesi",
  "Özyeğin Üniversitesi",
  "Pamukkale Üniversitesi",
  "Piri Reis Üniversitesi",
  "Recep Tayyip Erdoğan Üniversitesi",
  "Sabancı Üniversitesi",
  "Sakarya Üniversitesi",
  "Selçuk Üniversitesi",
  "Siirt Üniversitesi",
  "Sinop Üniversitesi",
  "Süleyman Demirel Üniversitesi",
  "Şırnak Üniversitesi",
  "TED Üniversitesi",
  "TOBB Ekonomi ve Teknoloji Üniversitesi",
  "Torus Üniversitesi",
  "Trakya Üniversitesi",
  "Tunceli Üniversitesi",
  "Türk Hava Kurumu Üniversitesi",
  "Türk-Alman Üniversitesi",
  "Ufuk Üniversitesi",
  "Uludağ Üniversitesi",
  "Uluslararası Antalya Üniversitesi",
  "Uşak Üniversitesi",
  "Üsküdar Üniversitesi",
  "Yalova Üniversitesi",
  "Yaşar Üniversitesi",
  "Yeditepe Üniversitesi",
  "Yeni Yüzyıl Üniversitesi",
  "Yıldırım Beyazıt Üniversitesi",
  "Yıldız Teknik Üniversitesi",
  "Yüzüncü Yıl Üniversitesi",
  "Diğer",
];

const departments = [
  "Bilgisayar Mühendisliği",
  "Yazılım Mühendisliği",
  "Elektrik-Elektronik Mühendisliği",
  "Elektronik ve Haberleşme Mühendisliği",
  "Makine Mühendisliği",
  "Endüstri Mühendisliği",
  "İnşaat Mühendisliği",
  "Kimya Mühendisliği",
  "Çevre Mühendisliği",
  "Gıda Mühendisliği",
  "Maden Mühendisliği",
  "Metalurji ve Malzeme Mühendisliği",
  "Jeoloji Mühendisliği",
  "Jeofizik Mühendisliği",
  "Harita Mühendisliği",
  "Petrol ve Doğalgaz Mühendisliği",
  "Uçak Mühendisliği",
  "Havacılık ve Uzay Mühendisliği",
  "Biyomedikal Mühendisliği",
  "Mekatronik Mühendisliği",
  "Otomotiv Mühendisliği",
  "Tekstil Mühendisliği",
  "Enerji Sistemleri Mühendisliği",
  "Nükleer Enerji Mühendisliği",
  "Ziraat Mühendisliği",
  "Orman Mühendisliği",
  "Su Ürünleri Mühendisliği",
  "Tıp",
  "Diş Hekimliği",
  "Eczacılık",
  "Veterinerlik",
  "Hemşirelik",
  "Ebelik",
  "Fizyoterapi ve Rehabilitasyon",
  "Beslenme ve Diyetetik",
  "Odyoloji",
  "Sağlık Yönetimi",
  "Hukuk",
  "İşletme",
  "İktisat",
  "Uluslararası İlişkiler",
  "Uluslararası Ticaret",
  "Maliye",
  "Kamu Yönetimi",
  "Çalışma Ekonomisi ve Endüstri İlişkileri",
  "Bankacılık ve Finans",
  "Muhasebe ve Finans Yönetimi",
  "Lojistik Yönetimi",
  "Sigortacılık ve Risk Yönetimi",
  "Psikoloji",
  "Sosyoloji",
  "Felsefe",
  "Tarih",
  "Coğrafya",
  "Antropoloji",
  "Arkeoloji",
  "Sanat Tarihi",
  "Mimarlık",
  "İç Mimarlık",
  "Peyzaj Mimarlığı",
  "Şehir ve Bölge Planlama",
  "Grafik Tasarım",
  "Endüstriyel Tasarım",
  "Moda ve Tekstil Tasarımı",
  "İngiliz Dili ve Edebiyatı",
  "Amerikan Kültürü ve Edebiyatı",
  "Alman Dili ve Edebiyatı",
  "Fransız Dili ve Edebiyatı",
  "Türk Dili ve Edebiyatı",
  "Mütercim Tercümanlık (İngilizce)",
  "Doğu Dilleri ve Edebiyatları",
  "Matematik",
  "İstatistik",
  "Fizik",
  "Kimya",
  "Biyoloji",
  "Moleküler Biyoloji ve Genetik",
  "Biyoteknoloji",
  "Astronomi ve Uzay Bilimleri",
  "Öğretmenlik (Sınıf Öğretmenliği)",
  "Öğretmenlik (Matematik Öğretmenliği)",
  "Öğretmenlik (Fen Bilgisi Öğretmenliği)",
  "Öğretmenlik (İngilizce Öğretmenliği)",
  "Okul Öncesi Öğretmenliği",
  "Özel Eğitim Öğretmenliği",
  "Rehberlik ve Psikolojik Danışmanlık",
  "Halkla İlişkiler ve Reklamcılık",
  "Gazetecilik",
  "Radyo, Televizyon ve Sinema",
  "Yeni Medya ve İletişim",
  "Reklamcılık",
  "Turizm ve Otel İşletmeciliği",
  "Gastronomi ve Mutfak Sanatları",
  "Rekreasyon Yönetimi",
  "Spor Bilimleri",
  "Beden Eğitimi ve Spor Öğretmenliği",
  "Antrenörlük Eğitimi",
  "Sosyal Hizmet",
  "Aile ve Tüketici Bilimleri",
  "Bilgi ve Belge Yönetimi",
  "Müzik",
  "Resim",
  "Tiyatro",
  "Sinema ve Televizyon",
  "Bilişim Sistemleri Mühendisliği",
  "Yapay Zeka Mühendisliği",
  "Veri Bilimi",
  "Siber Güvenlik",
  "Oyun Tasarımı ve Geliştirme",
  "Uçak Gövde-Motor Bakım",
  "Denizcilik İşletmeleri Yönetimi",
  "Gemi İnşaatı ve Gemi Makineleri Mühendisliği",
  "Diğer",
];

const grades = ["Hazırlık", "1. Sınıf", "2. Sınıf", "3. Sınıf", "4. Sınıf", "5. Sınıf ve üzeri", "Yüksek Lisans", "Doktora"];

  const [isStudent, setIsStudent] = useState(null);
  const [school, setSchool] = useState("");
  const [department, setDepartment] = useState("");
  const [grade, setGrade] = useState("");
  const [profession, setProfession] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(null);

    if (!name.trim() || !surname.trim() || !email.trim() || !phone.trim() || !birthDate.trim() || !city.trim()) {
  setStatus({ type: "error", message: "Lütfen zorunlu alanları doldurun." });
  return;
    }

    if (isStudent === null) {
      setStatus({ type: "error", message: "Lütfen öğrenci olup olmadığınızı belirtin." });
      return;
    }

    if (isStudent === true && (!school.trim() || !department.trim() || !grade.trim())) {
      setStatus({ type: "error", message: "Lütfen okul, bölüm ve sınıf bilgilerinizi doldurun." });
      return;
    }

    if (isStudent === false && !profession.trim()) {
      setStatus({ type: "error", message: "Lütfen mesleğinizi girin." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: "error", message: "Lütfen geçerli bir email adresi girin." });
      return;
    }

    if (!/^[0-9\s()+-]+$/.test(phone)) {
      setStatus({ type: "error", message: "Telefon numarası sadece rakam içermeli." });
      return;
    }

    if (!isValidPhoneNumber(phone, countryCode)) {
      setStatus({ type: "error", message: "Lütfen geçerli bir telefon numarası girin." });
      return;
    } 

    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) age--;

    if (isNaN(age) || age < 13) {
      setStatus({ type: "error", message: "Lütfen geçerli bir doğum tarihi girin." });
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
      howHeard,
      isStudent,
      school: isStudent ? school : null,
      department: isStudent ? department : null,
      grade: isStudent ? grade : null,
      profession: isStudent ? null : profession,
    });
  
      if (result.basari) {
      setStatus({ type: "success", message: result.mesaj });
      setName("");
      setSurname("");
      setEmail("");
      setPhone("");
      setBirthDate("");
      setCity("");
      setHowHeard("");
      setIsStudent(null);
      setSchool("");
      setDepartment("");
      setGrade("");
      setProfession("");
    }else {
      setStatus({ type: "error", message: result.mesaj });
    }
  
    setIsSubmitting(false);
  }

  return (
    <div className={styles.page}>
      <main className={styles.card}>
        <Link href="/" className={styles.backButton} aria-label="Ana sayfaya dön">←</Link>
        <h1 className={styles.title}>Kayıt Formu</h1>
        <p className={styles.subtitle}>Lütfen topluluğumuza katılmak için aşağıdaki formu doldurun.</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <label className={styles.field}>
              <span>Ad*</span>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            </label>

            <label className={styles.field}>
              <span>Soyad*</span>
              <input type="text" value={surname} onChange={(e) => setSurname(e.target.value)} />
            </label>

            <label className={styles.field}>
              <span>Email*</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>

           <label className={styles.field}>
              <span>Telefon*</span>
              <div style={{ display: "flex", gap: "8px" }}>
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                >
                  {Object.entries(countryCodes).map(([code, label]) => (
                    <option key={code} value={code}>
                      {label}
                    </option>
                  ))}
                </select>
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
            </label>
            <label className={styles.field}>

              <span>Doğum Tarihi*</span>
              <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
            </label>
            <label className={styles.field}>

              <span>Şehir*</span>
              <input type="text" value={city} onChange={(e) => setCity(e.target.value)} />
            </label>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <span>Öğrenci misiniz?</span>
              <div style={{ display: "flex", gap: "16px", marginTop: "4px" }}>
                <label style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <input
                    type="radio"
                    name="isStudent"
                    checked={isStudent === true}
                    onChange={() => setIsStudent(true)}
                  />
                  Evet
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <input
                    type="radio"
                    name="isStudent"
                    checked={isStudent === false}
                    onChange={() => setIsStudent(false)}
                  />
                  Hayır
                </label>
              </div>
            </div>

            {isStudent === true && (
            <>
              <label className={styles.field}>
                <span>Okul</span>
                <select value={school} onChange={(e) => setSchool(e.target.value)}>
                  <option value="">Seçiniz</option>
                  {turkishUniversities.map((uni) => (
                    <option key={uni} value={uni}>
                      {uni}
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <span>Bölüm</span>
                <select value={department} onChange={(e) => setDepartment(e.target.value)}>
                  <option value="">Seçiniz</option>
                  {departments.map((dep) => (
                    <option key={dep} value={dep}>
                      {dep}
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.field}>
                <span>Sınıf</span>
                <select value={grade} onChange={(e) => setGrade(e.target.value)}>
                  <option value="">Seçiniz</option>
                  {grades.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}

          {isStudent === false && (
            <label className={`${styles.field} ${styles.fullWidth}`}>
              <span>Meslek</span>
              <input type="text" value={profession} onChange={(e) => setProfession(e.target.value)} />
            </label>
)}

            <label className={`${styles.field} ${styles.fullWidth}`}>
              <span>Bizi Nereden Duydunuz?</span>
              <select value={howHeard} onChange={(e) => setHowHeard(e.target.value)}>
                <option value="">Seçiniz</option>
                <option value="linkedin">LinkedIn</option>
                <option value="instagram">Instagram</option>
                <option value="arkadas">Arkadaş Tavsiyesi</option>
                <option value="etkinlik">Etkinlik</option>
                <option value="diger">Diğer</option>
              </select>
            </label>
          </div>

                  {status && (
          <p className={status.type === "error" ? styles.error : styles.success}>{status.message}</p>
        )}

        {status?.type === "success" && (
          <Link href="/deneyim-alani" className={styles.nextLink}>Deneyim Alanına Git →</Link>
        )}


          <button type="submit" className={styles.submit} disabled={isSubmitting}>
            {isSubmitting ? "Gönderiliyor..." : "Gönder"}
          </button>
        </form>
      </main>
    </div>
  );
}