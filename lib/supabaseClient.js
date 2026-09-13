import { createClient } from '@supabase/supabase-js';
//Kurduğumuz @supabase/supabase-js kütüphanesinden, bağlantı oluşturmamızı sağlayan createClient fonksiyonu içeri alınıyor.

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Supabase URL veya Anon Key .env.local dosyasında eksik!");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
//URL ve anahtar ile gerçek bağlantı ("client") oluşturuluyor ve export ile diğer dosyaların kullanımına açılıyor.