# Kodtrend CMS — İlk yönetici hesabı

Site: https://trdeepvoid.github.io/kodtrend-website/
Yönetim paneli: https://trdeepvoid.github.io/kodtrend-website/admin.html

## İlk yönetici hesabını etkinleştirme

Yönetim paneli herkese açık kayıt kabul etmez. İlk yönetici hesabını Supabase Dashboard üzerinden sen oluşturmalısın:

1. Supabase projesini aç: https://supabase.com/dashboard/project/culxphrkajhjoobnsxlt
2. Authentication → Users → Add user bölümünden kendi e-posta adresin ve güçlü bir şifreyle kullanıcı oluştur.
3. Oluşan kullanıcının e-posta adresini aşağıdaki SQL sorgusundaki EMAIL alanına yaz.
4. SQL Editor'de sorguyu çalıştır:

```sql
insert into public.admin_users (user_id)
select id from auth.users
where email = 'EMAIL'
on conflict (user_id) do nothing;
```

5. Yönetim panelinde aynı e-posta ve şifreyle oturum aç.

Bu işlem tamamlanana kadar panel girişe izin vermez. Admin yetkisi yalnızca admin_users tablosunda kayıtlı kullanıcıya verilir. Publishable key tarayıcıda kullanılmak üzere tasarlanmıştır; service_role/secret key site dosyalarına eklenmemiştir.

## İçerik yönetimi

- Genel içerik: hero ve marka kayıtlarını JSON biçiminde düzenle.
- Hizmetler: başlık, açıklama, simge, sıra ve yayın durumunu değiştir.
- Paketler: fiyat, açıklama ve özellikleri değiştir.
- Referanslar: proje başlığı, açıklama, görsel URL'si ve yayın durumunu değiştir.
- Görsel yükle: kayıt düzenlerken görsel seç; dosya Supabase Storage'daki kodtrend-media alanına yüklenir. Hero kaydında image, marka kaydında logo alanı güncellenir; referans kaydında image_url güncellenir.

Yalnızca JPEG, PNG, WebP ve SVG görselleri kabul edilir; dosya boyutu en fazla 10 MB'dır.
