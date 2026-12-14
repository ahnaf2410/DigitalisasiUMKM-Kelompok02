# DigitalisasiUMKM-Kelompok02

**Sistem Pencatatan Pesanan dan Perhitungan HPP Produk Rajut Custom Berbasis Web**

UMKM mitra: **Ma.Crocht** (kerajinan rajut/amigurumi), Jelegong, Rancaekek, Bandung.
Mata kuliah Digitalisasi UMKM · Kelas IF-7-A · Teknik Informatika, Universitas Muhammadiyah Bandung · Ganjil 2026/2027.

## Anggota Tim (Kelompok 2)

| Nama | NIM | Peran |
|------|-----|-------|
| Ahnaf Musyaffa | 230102012 | Ketua, teknis (backend & integrasi) |
| Tia Pebriyanti | 230102125 | Desain & dokumentasi |

Dosen: Taufik Rahmat Kurniawan, S.Kom., M.T.

## Deskripsi Singkat

Ma.Crocht menerima pesanan rajut custom lewat Instagram, TikTok, dan WhatsApp, tetapi pesanan belum tercatat
terstruktur, biaya bahan dan waktu tidak dicatat per produk, dan harga jual masih perkiraan tanpa HPP baku.
Proyek ini membangun aplikasi web agar pemilik dapat:

- **F-01** mencatat pesanan dan statusnya (Antrean → Proses Rajut → Finishing → Selesai)
- **F-02** mendata bahan baku (stok benang, satuan, harga per unit)
- **F-03** menghitung HPP dan estimasi harga jual
- **F-04** melihat dashboard KPI dan laporan (pendapatan, biaya produksi, estimasi laba)
- **F-05** login dan hak akses

Rumus HPP (R-04): `HPP = Σ(jumlah bahan × harga per unit) + biaya tenaga kerja + biaya tambahan`
Estimasi harga jual (R-05): `HPP × (1 + target keuntungan %)`

## Arsitektur

```
Web Dashboard ──WSS──> MQTT Broker (Mosquitto/EMQX) <──TLS── Backend Node.js (Express) ──SQL──> Supabase (PostgreSQL)
      └────────── HTTPS (login & ekspor laporan) ──────────────────┘
```

Topik MQTT berawalan `macrocht/v1/` (QoS 1, retained untuk status/stok/KPI), contoh:
`orders/new`, `orders/{id}/status`, `inventory/{id}/stock`, `hpp/calc/request`, `reports/summary/{reqId}`.

## Struktur Repositori

```
backend/    Node.js + Express + MQTT.js (REST API, prototipe topik HPP, tes)
database/   schema.sql untuk Supabase
```

## Menjalankan Backend

Butuh Node.js 22+.

```bash
cd backend
cp .env.example .env
npm install
npm test        # uji rumus HPP
npm start       # http://localhost:3000/api/health
```

Contoh hitung HPP lewat REST:

```bash
curl -X POST http://localhost:3000/api/hpp -H "Content-Type: application/json" \
  -d '{"bahan":[{"jumlah":3,"hargaPerUnit":15000}],"tenagaKerja":30000,"biayaTambahan":4000,"targetKeuntungan":30}'
```

## Rencana (Minggu 9–15)

| Minggu | Kegiatan |
|--------|----------|
| 9 | Setup repo, backend base, skema DB, prototipe MQTT satu topik |
| 10 | Login (F-05), pesanan (F-01) |
| 11 | Bahan baku (F-02), HPP (F-03) |
| 12 | Dashboard & laporan (F-04), integrasi, uji |
| 13 | UAT dengan mitra & perbaikan |
| 14 | Laporan akhir & dokumentasi |
| 15 | Finalisasi, video demo, artikel |
