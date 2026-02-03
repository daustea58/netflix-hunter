# 🇮🇩 Panduan Lengkap Netflix Hunter

## 📱 Cara Setup Telegram Bot (Bahasa Indonesia)

### Langkah 1: Buat Bot Telegram

1. Buka aplikasi **Telegram** di HP/komputer
2. Cari **@BotFather** (ini bot resmi Telegram)
3. Klik Start, lalu ketik: `/newbot`
4. Bot akan tanya nama bot, contoh: `Netflix Hunter Bot`
5. Bot akan tanya username, harus diakhiri dengan `bot`, contoh: `netflix_hunter_bot`
6. **SIMPAN TOKEN** yang diberikan, contohnya:
   ```
   1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
   ```
   ⚠️ Jangan kasih token ini ke orang lain!

### Langkah 2: Dapatkan Chat ID Anda

**Cara Paling Mudah:**
1. Cari **@userinfobot** di Telegram
2. Klik Start
3. Bot akan otomatis kirim ID Anda
4. **SIMPAN ANGKA ITU**, contoh: `123456789`

**Cara Alternatif:**
1. Cari bot Anda yang baru dibuat (username yang tadi)
2. Klik Start atau kirim pesan apa saja
3. Buka browser, masuk ke link ini (ganti YOUR_BOT_TOKEN dengan token Anda):
   ```
   https://api.telegram.org/botYOUR_BOT_TOKEN/getUpdates
   ```
4. Cari angka setelah `"chat":{"id":` - itu Chat ID Anda

### Langkah 3: Masukkan ke File .env

1. Buka file `.env` di folder project
2. Isi seperti ini (ganti dengan data Anda):
   ```
   TELEGRAM_BOT_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
   TELEGRAM_CHAT_ID=123456789
   ```

## 🚀 Cara Deploy ke Netlify

### Cara 1: Pakai Netlify CLI (Paling Mudah)

**Persiapan:**
```bash
# Install Netlify CLI
npm install -g netlify-cli
```

**Deploy:**
```bash
# Masuk ke folder project
cd netflix-hunter

# Login ke Netlify
netlify login

# Deploy
netlify init
```

Ikuti langkah-langkahnya:
- Pilih "Create & configure a new site"
- Pilih team Anda
- Build command: kosongkan aja (tekan Enter)
- Publish directory: ketik `public`

**Masukkan Environment Variables:**
```bash
netlify env:set TELEGRAM_BOT_TOKEN "token_bot_anda"
netlify env:set TELEGRAM_CHAT_ID "chat_id_anda"
```

**Deploy:**
```bash
netlify deploy --prod
```

Selesai! Anda akan dapat link seperti: `https://nama-site.netlify.app`

### Cara 2: Upload Manual (Paling Gampang)

1. **Buka** [netlify.com](https://www.netlify.com)
2. **Login/Daftar** dengan akun GitHub/Email
3. **Klik** "Add new site" → "Deploy manually"
4. **Drag & Drop** folder `netflix-hunter` ke browser
5. **Tunggu** sampai deploy selesai
6. **Tambah Environment Variables:**
   - Klik site Anda
   - Site settings → Environment variables → Add variable
   - Tambahkan:
     - Key: `TELEGRAM_BOT_TOKEN`, Value: token bot Anda
     - Key: `TELEGRAM_CHAT_ID`, Value: chat ID Anda
7. **Redeploy:**
   - Deploys → Trigger deploy → Deploy site

### Cara 3: Dari GitHub (Recommended untuk Project Tugas)

1. **Upload ke GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Project Netflix Hunter"
   git remote add origin https://github.com/username/repo-name.git
   git push -u origin main
   ```

2. **Connect ke Netlify:**
   - Buka [app.netlify.com](https://app.netlify.com)
   - "Add new site" → "Import from Git"
   - Pilih GitHub, authorize
   - Pilih repository Anda

3. **Setting:**
   - Build command: kosongkan
   - Publish directory: `public`
   - Advanced → Environment variables:
     - `TELEGRAM_BOT_TOKEN`: isi token bot
     - `TELEGRAM_CHAT_ID`: isi chat ID

4. **Deploy site** - Klik tombol deploy!

## 🎯 Cara Pakai

1. **Buka link** yang dikasih Netlify
2. **Klik "I Understand"** di warning
3. **Klik "KLAIM SEKARANG"**
4. **Isi form** dengan data dummy (untuk test)
5. **Klik "Lanjutkan Verifikasi"**
6. **Izinkan lokasi** saat diminta
7. **Izinkan kamera** saat diminta
8. **Cek Telegram Anda** - semua data akan masuk ke chat bot!

## 📊 Data yang Dikumpulkan

Aplikasi ini akan mengumpulkan dan mengirim ke Telegram Anda:

✅ **Data Personal:**
- Nama lengkap
- Email
- Nomor telepon
- Tanggal lahir
- Alamat

✅ **Data Device:**
- Browser & versi
- Operating system
- Resolusi layar
- CPU cores
- Timezone
- Bahasa

✅ **Data Lokasi:**
- Koordinat GPS (latitude, longitude)
- Akurasi lokasi
- Alamat lengkap
- Link Google Maps

✅ **Foto:**
- 3 foto dari kamera depan
- Timestamp setiap foto

## ⚠️ Penting untuk Tugas Sekolah

### Yang Harus Dilakukan:
- ✅ Jelaskan ke teman/target bahwa ini demo pendidikan
- ✅ Minta izin sebelum test ke orang lain
- ✅ Hapus data setelah demo selesai
- ✅ Presentasikan cara kerja phishing dengan etis
- ✅ Tambahkan warning yang jelas di aplikasi

### Jangan Dilakukan:
- ❌ Pakai untuk nipu orang sungguhan
- ❌ Share link tanpa izin
- ❌ Simpan data pribadi orang lain
- ❌ Pakai untuk hal ilegal
- ❌ Claim sebagai Netflix asli

## 🔧 Troubleshooting

### Data Tidak Masuk ke Telegram?

**Cek Token & Chat ID:**
```bash
# Test bot token (ganti dengan token Anda)
curl https://api.telegram.org/bot<TOKEN>/getMe
```

Harusnya return info bot Anda.

**Pastikan:**
- Token dan Chat ID benar (no typo)
- Sudah kirim pesan ke bot minimal 1x
- Environment variables sudah di-set di Netlify
- Bot belum di-block

### Kamera Tidak Mau Jalan?

- ✅ Pastikan pakai HTTPS (Netlify otomatis HTTPS)
- ✅ Izinkan akses kamera di browser
- ✅ Coba browser lain (Chrome/Firefox)
- ✅ Cek di console browser ada error apa

### Lokasi Tidak Terdeteksi?

- ✅ Aktifkan Location Services di device
- ✅ Izinkan akses lokasi di browser
- ✅ Matikan VPN kalau pakai
- ✅ Coba di HP (biasanya lebih akurat)

## 📱 Test di Local (Sebelum Deploy)

Untuk test di komputer sebelum deploy:

```bash
# Install dependencies
npm install

# Start local server
netlify dev
```

Buka `http://localhost:8888` di browser untuk test.

## 💡 Tips untuk Presentasi Tugas

1. **Jelaskan Konsep Phishing:**
   - Apa itu phishing
   - Kenapa berbahaya
   - Contoh serangan real

2. **Demo Live:**
   - Tunjukkan flow lengkap
   - Tunjukkan data yang masuk ke Telegram
   - Explain setiap step

3. **Highlight Pembelajaran:**
   - Cara deteksi phishing
   - Permission yang diminta
   - Red flags yang harus diwaspadai

4. **Aspek Etis:**
   - Jelaskan ini hanya untuk edukasi
   - Bahaya penggunaan ilegal
   - Pentingnya izin dan consent

## 🎓 Untuk Pendamping/Guru

Tool ini cocok untuk:
- Pembelajaran cybersecurity
- Demo social engineering
- Security awareness training
- Understanding browser APIs
- Full-stack development learning

**Topik yang bisa dibahas:**
- Web APIs (Geolocation, MediaDevices)
- Serverless Functions
- Telegram Bot API
- Frontend Development
- User Privacy & Security
- Ethical Hacking

## 📞 Butuh Bantuan?

Kalau ada masalah:
1. Baca README.md (versi English) - lebih lengkap
2. Cek Netlify deploy logs
3. Cek browser console untuk errors
4. Test bot Telegram secara terpisah dulu
5. Pastikan environment variables sudah benar

## ✅ Checklist Sebelum Submit Tugas

- [ ] Aplikasi bisa jalan di Netlify
- [ ] Data masuk ke Telegram dengan benar
- [ ] Foto terkirim ke Telegram
- [ ] Lokasi terdeteksi dan tampil
- [ ] Ada warning educational purpose
- [ ] README/dokumentasi lengkap
- [ ] Screenshot hasil untuk laporan
- [ ] Penjelasan etika dan legal

## 🎯 Hasil Akhir

Setelah selesai setup, Anda akan punya:
- ✅ Website phishing demo yang profesional
- ✅ Tampilan mirip Netflix (responsive)
- ✅ Sistem capture data lengkap
- ✅ Integrasi Telegram otomatis
- ✅ Deploy di Netlify (bisa diakses dari mana saja)
- ✅ Project yang impressive untuk tugas!

## 🌟 Bonus Tips

**Untuk nilai lebih:**
- Tambahkan analisis keamanan di laporan
- Buat video demo lengkap
- Jelaskan cara proteksi dari phishing
- Tambahkan fitur logging lebih detail
- Buat comparison dengan kasus phishing real

---

**Semangat untuk tugas sekolahnya! 📚🎓**

**Gunakan dengan bijak dan etis! 🔒**
