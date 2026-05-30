# 🕹️ Playstation99 GameZone ERP System

Boutique Playstation zallari va zamonaviy GameZone klublari uchun mo'ljallangan yuqori toifadagi, premium boshqaruv (ERP) va savdo (POS) tizimi. Telegram Mini App (mobile-first) formatida yozilgan bo'lib, o'ta chiroyli glassmorphism, soft-ui va to'q neon dizayn elementlarini mujassamlashtirgan.

---

## 🚀 Asosiy Imkoniyatlar (Features)

*   **📱 Telegram Mini App & Emulator Rejimi**:
    *   Figma Canvas Mode (4 ta sahifa yonma-yon) va Interaktiv Emulator rejimlari o'rtasida osongina almashish imkoniyati.
*   **⏱️ Real-Vaqt Rejimida Seanslarni Boshqarish**:
    *   Cheksiz (Open Time) yoki belgilangan vaqtli (1 soat, 2 soat va hkz) o'yin seanslarini ishga tushirish.
    *   Haqiqiy vaqtda ketayotgan vaqt va hisoblanayotgan narxni jonli kuzatish.
    *   Seans yakunlanganda barcha xaridlar va o'yin vaqtini jamlovchi **Premium Kvitansiya (Receipt)**.
*   **🛒 O'rnatilgan POS (Do'kon) Tizimi**:
    *   Ichimliklar, fast-food va shirinliklarni to'g'ridan-to'g'ri faol seanslarga yoki alohida xaridorga sotish.
    *   Omborda mahsulotlar qoldig'ini avtomatik kamaytirish.
*   **📉 Analitika va Xarajatlar Kalkulyatori**:
    *   Kunlik/Haftalik daromadlarni ko'rsatuvchi interaktiv grafiklar.
    *   Suv, elektr, do'kon zaxirasi, ijara va kommunal xizmatlar uchun mo'ljallangan **Dinamik Xarajatlar va Sof Foyda Kalkulyatori**.
*   **💾 Avtomatik LocalStorage Sinxronizatsiyasi**:
    *   Sahifa yangilanganda, o'chib yonganida yoki brauzer yopilganda ham faol seanslar, timerlar va moliyaviy hisobotlar yo'qolmaydi. Timerlar original boshlanish vaqtiga nisbatan avtomatik korreksiya qilinadi.

---

## 🎨 Dizayn Tizimi (Design System)

*   **Background**: Luxury och qaymoq rangli fon (`#FAF9F6`) va kontrast sarlavhalar.
*   **Console Cards**: To'q matli premium fon (`#111217`) va konsol turiga qarab tovlanuvchi neon soyalar:
    *   🥇 **PS5**: Oltin/Gold (`#FFD700`)
    *   🔴 **PS4 #01**: Neon Qizil (`#FF3B30`)
    *   🔵 **PS4 #02**: Neon Moviy (`#007AFF`)
    *   🟢 **PS3 #01**: Neon Yashil (`#30D158`)
    *   🟠 **PS3 #02**: Neon To'q sariq (`#FF9500`)
*   **Navigatsiya**: Oq shishasimon (glassmorphic) Bottom Navigation paneli va 45-darajali aylanadigan faol olmos (diamond) tugmalar.
*   **Yorqin tugmalar**: Yuqori darajali kontrastni ta'minlash uchun oq matnlar (`#FFFFFF`) va modern outline SVG ikonalar.

---

## 🛠️ Texnologik Stack

*   **Framework**: Vue 3 (Composition API)
*   **Build Tool**: Vite v5.4
*   **Styling**: Vanilla CSS (CSS Custom Properties)
*   **State Management**: Reactivity API & custom lightweight Shared Store
*   **Persistence**: LocalStorage API (deep watcher bilan)

---

## ⚡ Loyihani Ishga Tushirish (Local Setup)

Loyiha dependencies'larini o'rnating:
```bash
npm install
```

Loyihani developer rejimida ishga tushiring:
```bash
npm run dev
```
Ushbu buyruq ishga tushgach, brauzerda `http://localhost:5173/` manzilini oching.

Production build tayyorlash:
```bash
npm run build
```
Jihozlangan fayllar `/dist` papkasiga saqlanadi.
