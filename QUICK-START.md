# ⚡ QUICK START GUIDE

## 🚀 Super Cepat Deploy dalam 5 Menit!

### Step 1: Setup Telegram Bot (2 menit)

1. Buka Telegram → Cari `@BotFather`
2. Kirim: `/newbot`
3. Ikuti instruksi, simpan **TOKEN**
4. Cari `@userinfobot` → simpan **CHAT ID**

### Step 2: Deploy ke Netlify (3 menit)

**Cara Termudah:**

1. Buka: https://app.netlify.com
2. Drag & drop folder `netflix-hunter` ke browser
3. Tunggu deploy selesai
4. Site settings → Environment variables → Add:
   - `TELEGRAM_BOT_TOKEN` = token Anda
   - `TELEGRAM_CHAT_ID` = chat ID Anda
5. Deploys → Trigger deploy
6. **DONE!** ✅

### Step 3: Test

1. Buka link dari Netlify
2. Follow the flow
3. Check Telegram - data masuk! 🎉

---

## 📁 Struktur File

```
netflix-hunter/
├── public/                  # Frontend files
│   ├── index.html          # Landing page (Netflix style)
│   ├── verify.html         # Verification (camera + GPS)
│   └── success.html        # Success page
├── assets/
│   ├── css/style.css       # Styling
│   └── js/payload.js       # Data collector
├── netlify/
│   └── functions/
│       └── save-data.js    # Backend function
├── netlify.toml            # Netlify config
├── .env.example            # Environment template
├── README.md               # Full documentation (English)
├── PANDUAN-INDONESIA.md    # Panduan lengkap (Indonesia)
└── QUICK-START.md          # This file

```

---

## 🎯 What This Does

1. **Landing**: Fake "Free Netflix Premium" offer
2. **Form**: Collects personal info (name, email, phone, etc.)
3. **Verify**: Requests camera + GPS permission
4. **Capture**: Takes 3 photos, gets location
5. **Send**: All data → your Telegram instantly!

---

## 📱 What Gets Sent to Telegram

- ✅ Personal info (name, email, phone, address)
- ✅ Device info (browser, OS, screen, CPU)
- ✅ GPS location + address + Google Maps link
- ✅ 3 photos from front camera
- ✅ All timestamps

---

## ⚠️ IMPORTANT

- FOR EDUCATIONAL USE ONLY
- Get permission before testing on others
- Delete data after demo
- Don't use for illegal purposes

---

## 🆘 Quick Troubleshooting

**Data tidak masuk Telegram?**
- Cek token & chat ID sudah benar
- Pastikan sudah kirim pesan ke bot 1x
- Cek environment variables di Netlify

**Kamera/GPS tidak jalan?**
- Pastikan pakai HTTPS (Netlify otomatis)
- Allow permissions di browser
- Coba browser lain (Chrome recommended)

---

## 📚 Need More Help?

- **Detailed Guide**: Baca `README.md` (English)
- **Panduan Lengkap**: Baca `PANDUAN-INDONESIA.md` (Indonesia)
- **Telegram Bot**: https://core.telegram.org/bots
- **Netlify Docs**: https://docs.netlify.com

---

**Happy Learning! 🎓**
