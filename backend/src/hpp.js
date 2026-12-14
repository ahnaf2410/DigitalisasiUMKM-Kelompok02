// R-04: HPP = (jumlah × harga per unit) + tenaga kerja + biaya tambahan
// R-05: estimasi harga jual = HPP × (1 + target keuntungan %)
export function hitungHpp({ bahan = [], tenagaKerja = 0, biayaTambahan = 0 }) {
  const angka = [tenagaKerja, biayaTambahan, ...bahan.flatMap((b) => [b.jumlah, b.hargaPerUnit])];
  if (angka.some((n) => typeof n !== 'number' || !Number.isFinite(n) || n < 0)) {
    throw new Error('Semua nilai harus angka >= 0');
  }
  const biayaBahan = bahan.reduce((total, b) => total + b.jumlah * b.hargaPerUnit, 0);
  return { biayaBahan, tenagaKerja, biayaTambahan, hpp: biayaBahan + tenagaKerja + biayaTambahan };
}

export function estimasiHargaJual(hpp, targetKeuntunganPersen) {
  return Math.round(hpp * (1 + targetKeuntunganPersen / 100));
}
