'use server';

import { supabase } from './supabaseClient';

export async function kayitOlustur(data) {
    const name = data.name?.trim();
    const surname = data.surname?.trim();
    const email = data.email?.trim();
    const phone = data.phone?.trim();
    const birthDate = data.birthDate?.trim();
    const city = data.city?.trim();
    const isStudent = data.isStudent;
    const school = data.school?.trim();
    const department = data.department?.trim();
    const grade = data.grade?.trim();
    const profession = data.profession?.trim();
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
          is_student: isStudent,
          school: isStudent ? school : null,
          department: isStudent ? department : null,
          grade: isStudent ? grade : null,
          profession: isStudent ? null : profession,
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

export async function deneyimKaydiOlustur(data) {
  const fullName = data.fullName?.trim();
  const department = data.department?.trim();
  const email = data.email?.trim();

  if (!fullName || !department || !email) {
    return { basari: false, mesaj: "Lütfen ad soyad, bölüm ve email alanlarını doldurun." };
  }

  try {
    const { data: kayit, error: kayitError } = await supabase
      .from('topluluk_kayit')
      .select('id')
      .ilike('email', email)
      .maybeSingle();

    if (kayitError) {
      throw new Error(kayitError.message);
    }

    if (!kayit) {
      return {
        basari: false,
        mesaj: "Deneyim alanına kayıt olmak için önce kayıt formunu doldurmalısınız.",
      };
    }

    const { error } = await supabase
      .from('deneyim_alani')
      .insert([{ full_name: fullName, department, email }]);

    if (error) {
      throw new Error(error.message);
    }

    return { basari: true, mesaj: "Kaydınız alındı!" };

  } catch (hata) {
    console.error("Deneyim Kayıt Hatası:", hata);
    return { basari: false, mesaj: "Kayıt sırasında bir hata oluştu." };
  }
}