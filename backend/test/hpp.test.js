import test from 'node:test';
import assert from 'node:assert/strict';
import { hitungHpp, estimasiHargaJual } from '../src/hpp.js';

test('HPP sama dengan hitungan manual', () => {
  // 3 gulung benang × 15.000 + isian 1 × 5.000 + tenaga kerja 30.000 + kemasan 4.000
  const r = hitungHpp({
    bahan: [{ jumlah: 3, hargaPerUnit: 15000 }, { jumlah: 1, hargaPerUnit: 5000 }],
    tenagaKerja: 30000,
    biayaTambahan: 4000,
  });
  assert.equal(r.biayaBahan, 50000);
  assert.equal(r.hpp, 84000);
});

test('estimasi harga jual dengan target keuntungan 30%', () => {
  assert.equal(estimasiHargaJual(84000, 30), 109200);
});

test('nilai negatif ditolak', () => {
  assert.throws(() => hitungHpp({ bahan: [{ jumlah: -1, hargaPerUnit: 1000 }] }));
});
