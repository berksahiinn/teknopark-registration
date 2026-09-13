'use server';

import { supabase } from './supabaseClient';

// 1. ANA TOPLULUK KAYIT FONKSİYONU (/kayit sayfası için)
export async function kayitOlustur(data) {
    const name = data.name?.trim();
    const surname = data.surname?.trim();
    const email = data.email?.trim();
    const phone = data.phone?.trim();
    const birthDate = data.birthDate?.trim();
    const city = data.city?.trim();
    const interests = data.interests?.trim();
    const howHeard = data.howHeard?.trim();
  
    if (!name || !surname || !email || !phone || !birthDate || !city) {
      return { basari: false, mesaj: "Lütfen zorunlu alanları eksiksiz doldurun." };
    }
  
    try {
      const { error } = await supabase
        .from('topluluk_kayit')
        .insert([{
          name,
          surname,
          email,
          phone,
          birth_date: birthDate,
          city,
          interests: interests || null,
          how_heard: howHeard || null,
        }]);
  
      if (error) {
        if (error.code === '23505') {
          return { basari: false, mesaj: "Bu e-posta adresiyle zaten kayıt oluşturulmuş." };
        }
        throw new Error(error.message);
      }
  
      return { basari: true, mesaj: "Harika! Kaydın başarıyla tamamlandı." };
  
    } catch (hata) {
      console.error("Sistem Hatası:", hata);
      return { basari: false, mesaj: "Sunucu kaynaklı bir sorun oluştu." };
    }
  }

// 2. DENEYİM ALANI KAYIT FONKSİYONU (/form2 sayfası için)
export async function deneyimKaydiOlustur(data) {
  const name = data.name?.trim();
  const email = data.email?.trim();
  const phone = data.phone?.trim();
  const department = data.department?.trim();
  const grade = data.grade?.trim();

  if (!name || !email || !phone || !department || !grade) {
    return { basari: false, mesaj: "Lütfen tüm alanları doldurun." };
  }

  try {
    const { error } = await supabase
      .from('deneyim_alani')
      .insert([{ name, email, phone, department, grade }]);

    if (error) {
      if (error.code === '23505') {
        return { basari: false, mesaj: "Bu e-posta adresiyle zaten kayıt oluşturulmuş." };
      }
      throw new Error(error.message);
    }

    return { basari: true, mesaj: "Kaydınız alındı!" };

  } catch (hata) {
    console.error("Deneyim Kayıt Hatası:", hata);
    return { basari: false, mesaj: "Bir hata oluştu." };
  }
}