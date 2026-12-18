import {
  BOBOT_RAPOR_PENDIDIKAN_PERSEN,
  BUTIR_INSTRUMEN_2024,
  KOMPONEN_METADATA,
  PRASYARAT_WAJIB,
} from '../data/banPdm2024';
import {
  FIELD_LIMITS,
  type AccreditationResult,
  type ButirAssessment,
  type DokumenBukti,
  type JadwalVisitasi,
  type KomponenId,
  type KomponenScoreSummary,
  type PredikatAkreditasi,
  type RencanaTindakLanjut,
  type SchoolProfile,
} from '../types/accreditation';

export function roundToOneDecimal(value: number): number {
  return Math.round(value * 10) / 10;
}

export function clampScore(value: number, min = 0, max = 100): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function calculateComponentSummary(
  komponenId: KomponenId,
  assessments: Record<string, ButirAssessment>
): KomponenScoreSummary {
  const meta = KOMPONEN_METADATA[komponenId];
  const butirs = BUTIR_INSTRUMEN_2024.filter((b) => b.komponenId === komponenId);

  let skorTotal = 0;
  let butirSiapCount = 0;
  let indikatorTerpenuhi = 0;
  let indikatorTotal = 0;

  for (const def of butirs) {
    const a = assessments[def.id];
    const skor = a ? Math.min(4, Math.max(1, a.skor)) : 1;
    skorTotal += skor;
    if (a?.status === 'Siap Sispena') {
      butirSiapCount += 1;
    }
    const validIds = new Set(def.indikator.map((i) => i.id));
    const checkedValid = (a?.checkedIndikatorIds ?? []).filter((id) =>
      validIds.has(id)
    ).length;
    indikatorTerpenuhi += checkedValid;
    indikatorTotal += def.indikator.length;
  }

  const rataRataSkor = butirs.length > 0 ? skorTotal / butirs.length : 0;
  // Skala 1..4 dikonversi ke skala 0..100 (skor 4 = 100, skor 1 = 25)
  const nilaiSkala100 = (rataRataSkor / 4) * 100;

  return {
    komponenId,
    nama: meta.nama,
    bobotPersen: meta.bobotPersen,
    rataRataSkor: roundToOneDecimal(rataRataSkor),
    nilaiSkala100: roundToOneDecimal(nilaiSkala100),
    butirCount: butirs.length,
    butirSiapCount,
    indikatorTerpenuhi,
    indikatorTotal,
  };
}

export function calculateRaporPendidikanScore(school: SchoolProfile): number {
  const indicators = [
    clampScore(school.raporLiterasi),
    clampScore(school.raporNumerasi),
    clampScore(school.raporKarakter),
    clampScore(school.raporIklimKeamanan),
    clampScore(school.raporIklimKebinekaan),
    clampScore(school.raporKualitasPembelajaran),
  ];
  const avg = indicators.reduce((acc, v) => acc + v, 0) / indicators.length;
  return roundToOneDecimal(avg);
}

export function determinePredikat(nilaiAkhir: number): {
  predikat: PredikatAkreditasi;
  label: string;
} {
  if (nilaiAkhir >= 91) {
    return { predikat: 'A', label: 'Terakreditasi A (Unggul)' };
  }
  if (nilaiAkhir >= 81) {
    return { predikat: 'B', label: 'Terakreditasi B (Baik)' };
  }
  if (nilaiAkhir >= 71) {
    return { predikat: 'C', label: 'Terakreditasi C (Cukup)' };
  }
  return { predikat: 'TT', label: 'Belum Memenuhi Batas Minimal (TT)' };
}

export function calculateAccreditationResult(
  school: SchoolProfile,
  assessments: Record<string, ButirAssessment>,
  dokumenList: DokumenBukti[],
  rtlList: RencanaTindakLanjut[],
  visitasiList: JadwalVisitasi[]
): AccreditationResult {
  const k1 = calculateComponentSummary(1, assessments);
  const k2 = calculateComponentSummary(2, assessments);
  const k3 = calculateComponentSummary(3, assessments);
  const nilaiRapor = calculateRaporPendidikanScore(school);

  const rawFinal =
    (k1.nilaiSkala100 * k1.bobotPersen) / 100 +
    (k2.nilaiSkala100 * k2.bobotPersen) / 100 +
    (k3.nilaiSkala100 * k3.bobotPersen) / 100 +
    (nilaiRapor * BOBOT_RAPOR_PENDIDIKAN_PERSEN) / 100;

  const nilaiAkhir = roundToOneDecimal(clampScore(rawFinal));
  const { predikat, label } = determinePredikat(nilaiAkhir);

  const validPrasyarat = new Set(PRASYARAT_WAJIB.map((p) => p.id));
  const prasyaratTerpenuhi = school.prasyaratCompletedIds.filter((id) =>
    validPrasyarat.has(id)
  ).length;
  const prasyaratTotal = PRASYARAT_WAJIB.length;

  const butirSiapSispena =
    k1.butirSiapCount + k2.butirSiapCount + k3.butirSiapCount;
  const dokumenLengkap = dokumenList.filter((d) => d.status === 'Lengkap').length;
  const rtlSelesai = rtlList.filter((r) => r.status === 'Selesai').length;
  const visitasiSiap = visitasiList.filter((v) => v.siap).length;

  // Indeks kesiapan administrasi gabungan (prasyarat 25%, butir siap 35%, dokumen lengkap 25%, visitasi/rtl 15%)
  const ratioPrasyarat = prasyaratTotal > 0 ? prasyaratTerpenuhi / prasyaratTotal : 1;
  const ratioButir = butirSiapSispena / BUTIR_INSTRUMEN_2024.length;
  const ratioDokumen =
    dokumenList.length > 0 ? dokumenLengkap / dokumenList.length : 0;
  const totalChecklist = rtlList.length + visitasiList.length;
  const ratioOperasional =
    totalChecklist > 0 ? (rtlSelesai + visitasiSiap) / totalChecklist : 1;

  const kesiapanPersen = Math.round(
    (ratioPrasyarat * 0.25 +
      ratioButir * 0.35 +
      ratioDokumen * 0.25 +
      ratioOperasional * 0.15) *
      100
  );

  return {
    nilaiKomponen1: k1,
    nilaiKomponen2: k2,
    nilaiKomponen3: k3,
    nilaiRaporPendidikan: nilaiRapor,
    bobotRaporPersen: BOBOT_RAPOR_PENDIDIKAN_PERSEN,
    nilaiAkhir,
    predikat,
    labelPredikat: label,
    prasyaratTerpenuhi,
    prasyaratTotal,
    semuaPrasyaratTerpenuhi: prasyaratTerpenuhi === prasyaratTotal,
    butirSiapSispena,
    dokumenLengkap,
    dokumenTotal: dokumenList.length,
    rtlSelesai,
    rtlTotal: rtlList.length,
    visitasiSiap,
    visitasiTotal: visitasiList.length,
    kesiapanPersen,
  };
}

export function validateSchoolProfile(profile: SchoolProfile): string | null {
  const nama = profile.namaSekolah.trim();
  if (
    nama.length < FIELD_LIMITS.namaSekolah.min ||
    nama.length > FIELD_LIMITS.namaSekolah.max
  ) {
    return 'Nama sekolah harus antara 2 hingga 140 karakter.';
  }
  if (!FIELD_LIMITS.npsnPattern.test(profile.npsn.trim())) {
    return 'NPSN wajib terdiri dari tepat 8 digit angka.';
  }
  const alamat = profile.alamat.trim();
  if (
    alamat.length < FIELD_LIMITS.alamat.min ||
    alamat.length > FIELD_LIMITS.alamat.max
  ) {
    return 'Alamat sekolah harus diisi minimal 3 karakter.';
  }
  if (profile.kecamatan.trim().length < 2 || profile.kabupatenKota.trim().length < 2 || profile.provinsi.trim().length < 2) {
    return 'Kecamatan, Kabupaten/Kota, dan Provinsi wajib diisi.';
  }
  if (profile.kepalaSekolah.trim().length < 2) {
    return 'Nama Kepala Sekolah wajib diisi.';
  }
  if (profile.tahunPelajaran.trim().length < 4) {
    return 'Tahun Pelajaran wajib diisi (contoh: 2026/2027).';
  }
  if (profile.jumlahRombel < 0 || profile.jumlahSiswa < 0 || profile.jumlahGuru < 0) {
    return 'Jumlah rombel, siswa, dan guru tidak boleh negatif.';
  }
  return null;
}

export function validateDokumenInput(
  input: Omit<DokumenBukti, 'id'>
): string | null {
  const judul = input.judul.trim();
  if (
    judul.length < FIELD_LIMITS.judulDokumen.min ||
    judul.length > FIELD_LIMITS.judulDokumen.max
  ) {
    return 'Judul dokumen bukti harus diisi (2–180 karakter).';
  }
  if (!input.butirId.trim()) {
    return 'Pilih butir instrumen terkait untuk dokumen ini.';
  }
  if (input.penanggungJawab.trim().length < 2) {
    return 'Nama penanggung jawab dokumen wajib diisi.';
  }
  if (input.tautan.trim().length > FIELD_LIMITS.tautan.max) {
    return 'Tautan dokumen maksimal 500 karakter.';
  }
  return null;
}

export function validateRtlInput(
  input: Omit<RencanaTindakLanjut, 'id'>
): string | null {
  const judul = input.judul.trim();
  if (
    judul.length < FIELD_LIMITS.judulDokumen.min ||
    judul.length > FIELD_LIMITS.judulDokumen.max
  ) {
    return 'Judul rencana tindak lanjut harus diisi (2–180 karakter).';
  }
  if (!input.butirId.trim()) {
    return 'Pilih butir instrumen terkait.';
  }
  if (input.penanggungJawab.trim().length < 2) {
    return 'Penanggung jawab RTL wajib diisi.';
  }
  return null;
}

export function validateVisitasiInput(
  input: Omit<JadwalVisitasi, 'id'>
): string | null {
  if (input.waktu.trim().length < FIELD_LIMITS.waktuVisitasi.min) {
    return 'Rentang waktu agenda visitasi wajib diisi (mis. 08.00 - 09.30).';
  }
  if (input.kegiatan.trim().length < 2) {
    return 'Nama kegiatan visitasi wajib diisi.';
  }
  return null;
}
