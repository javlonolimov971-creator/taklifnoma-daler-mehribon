# Imronbek & Nilufar — To'y Taklifnomasi (Wedding Invitation)

Zamonaviy **Web Motion animatsiyalari** hamda **Luxury Minimalist UX/UI** dizayniga ega bo'lgan interaktiv mobile-first veb-taklifnoma.

---

## 🌟 Asosiy Xususiyatlar va Bo'limlar

1. **Kirish animatsiyasi (Interactive Envelope & Wax Seal Intro):**
   - Sayt ochilganda interaktiv konvert va "I&N" oltin tamg'asi (Wax Seal) mehmonlarni kutib oladi.
   - "Taklifnomani ochish" bosilganda konvert ochiladi, bayramona konfetti otiladi va romantik kuy yangraydi.

2. **Bosh bo'lim (Hero Section):**
   - "D & M" aylanuvchi oltin monogramma gerbi.
   - Oltin porlovchi ("Gold Shimmer / Gradient") matnda **Imronbek & Nilufar** ismlari.
   - 22-Dekabr 14:00 gacha real vaqt rejimida ishlovchi **Countdown Timer** (Kun, Soat, Daqiqa, Soniya).
   - "Sizni baxtli kunimizning guvohi bo'lishga taklif etamiz!" taklif matni.

3. **To'y Tafsilotlari (Event Details Card):**
   - Sana va vaqt: **22-Dekabr, 14:00**.
   - Manzil: **Yakkasaroy to'yxonasi, Urgut tumani, Samarqand viloyati** (`39.400759, 67.102968`).
   - Bosiladigan xarita ko'rinishidagi tugma: ustiga bosilganda manzil **Google Maps**da ochiladi.
   - **Taqvimga qo'shish**: Google Calendar va Apple/Outlook `.ics` faylini bir marta bosishda saqlash (manzil taqvimga ham qo'shiladi).

4. **Interaktiv RSVP (Tashrifni tasdiqlash):**
   - Mehmonning ismi, telefoni, tashrif holati ("Albatta boraman" / "Bora olmayman"), mehmonlar soni va ezgu tilaklar maydoni.
   - Yuborilganda silliq **Pop-up tabrik modali** va **Konfetti animatsiyasi**.
   - Kiritilgan ma'lumotlar avtomatik `localStorage`ga saqlanadi.

5. **Tilaklar Devori (Wishes Wall):**
   - Mehmonlar qoldirgan ezgu tilaklar kartochka ko'rinishida real vaqtda yangilanadi.

6. **Fon Musiqasi Pleyeri:**
   - Ekranning pastki o'ng burchagida aylanuvchi vinil disk va urib turuvchi (Pulse Animation) pleyer tugmasi.
   - Web Audio API orqali yuqori sifatli, yumshoq akustik fortepiano/arfa ohangi (hech qanday tashqi havola uzilishisiz oflayn ham ishlaydi).
   - Istalgan tashqi mp3 faylni ulash imkoniyati ham mavjud (`#wedding-audio`).

7. **Vizual Effektivlik:**
   - Ekranda sekin parvoz qiluvchi oltin zarralar va oq atirgul barglari (Canvas Petals).
   - AOS/Framer Motion uslubidagi silliq Scroll Reveal (Fade-Up, Staggered Reveal).
   - Parallax chuqurlik effekti.

---

## 📁 Fayllar Strukturasi

- [index.html](file:///c:/Users/javlo/Desktop/Taklifnoma!/index.html) — Asosiy HTML tuzilmasi, Tailwind CSS va komponentlar.
- [style.css](file:///c:/Users/javlo/Desktop/Taklifnoma!/style.css) — Maxsus oltin gradientlar, kartochka stillari va silliq Web Motion animatsiyalari.
- [script.js](file:///c:/Users/javlo/Desktop/Taklifnoma!/script.js) — Countdown taymer, Web Audio kuyi, RSVP forma boshqaruvi, taqvim generatsiyasi va Canvas barglari.

---

## 🚀 Ishga Tushirish

Faylni to'g'ridan-to'g'ri brauzerda ochishingiz yoki VS Code "Live Server" kengaytmasi orqali ishga tushirishingiz mumkin.

## 🌐 GitHub va Vercel

- GitHub: https://github.com/javlonolimov971-creator/taklifnoma-daler-mehribon
- Vercel (production): https://taklifnoma-daler-mehribon.vercel.app

GitHub repositoriyasi Vercel loyihasiga ulangan: `main` branchga yangi commit yuborilsa, sayt avtomatik qayta deploy qilinadi. Statik fayllar (`index.html`, `style.css`, `script.js`) to'g'ridan-to'g'ri ildizdan xizmat qiladi, build bosqichi talab qilinmaydi.
