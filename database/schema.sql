-- Skema awal Ma.Crocht (Supabase / PostgreSQL). Login memakai Supabase Auth (F-05).

create type status_pesanan as enum ('Antrean', 'Proses Rajut', 'Finishing', 'Selesai');

-- F-02: bahan baku & stok
create table bahan (
  id            bigint generated always as identity primary key,
  nama          text not null,
  satuan        text not null,                 -- gulung, gram, pcs
  stok          numeric(12,2) not null default 0 check (stok >= 0),
  harga_per_unit numeric(12,2) not null check (harga_per_unit >= 0),
  stok_minimum  numeric(12,2) not null default 0,
  created_at    timestamptz not null default now()
);

-- F-01: pesanan custom
create table pesanan (
  id             bigint generated always as identity primary key,
  nama_pelanggan text not null,
  produk         text not null,
  jumlah         int not null check (jumlah > 0),
  tanggal        date not null default current_date,
  catatan        text,
  status         status_pesanan not null default 'Antrean',
  harga_jual     numeric(12,2),
  created_at     timestamptz not null default now()
);

-- F-03: hasil perhitungan HPP (boleh terkait pesanan)
create table perhitungan_hpp (
  id                bigint generated always as identity primary key,
  pesanan_id        bigint references pesanan(id) on delete set null,
  nama_produk       text not null,
  biaya_bahan       numeric(12,2) not null,
  tenaga_kerja      numeric(12,2) not null default 0,
  biaya_tambahan    numeric(12,2) not null default 0,
  hpp               numeric(12,2) not null,
  target_keuntungan numeric(5,2) not null default 0,  -- persen
  estimasi_harga_jual numeric(12,2) not null,
  created_at        timestamptz not null default now()
);

-- Rincian bahan yang dipakai pada satu perhitungan HPP
create table perhitungan_bahan (
  perhitungan_id bigint not null references perhitungan_hpp(id) on delete cascade,
  bahan_id       bigint not null references bahan(id),
  jumlah         numeric(12,2) not null check (jumlah >= 0),
  harga_per_unit numeric(12,2) not null,          -- disalin saat hitung agar riwayat tetap
  primary key (perhitungan_id, bahan_id)
);
