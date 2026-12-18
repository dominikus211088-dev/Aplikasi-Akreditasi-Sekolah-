export type StatusSekolah = 'Negeri' | 'Swasta';
export type TargetAkreditasi = 'A' | 'B' | 'C';
export type KurikulumBerlaku =
  | 'Kurikulum Merdeka'
  | 'Kurikulum Nasional (Permendikbudristek 12/2024)';

export type StatusButir = 'Belum Diisi' | 'Draf' | 'Siap Sispena';
export type JenisPembuktian =
  | 'Telaah Dokumen'
  | 'Observasi'
  | 'Wawancara'
  | 'Rapor Pendidikan';
export type StatusDokumen = 'Lengkap' | 'Perlu Revisi' | 'Belum Ada';
export type PrioritasRtl = 'Tinggi' | 'Sedang' | 'Rendah';
export type StatusRtl = 'Terjadwal' | 'Berjalan' | 'Selesai';
export type HariVisitasi = 'Hari 1' | 'Hari 2';
export type MetodeVisitasi =
  | 'Observasi'
  | 'Wawancara'
  | 'Telaah Dokumen'
  | 'Temu Awal & Akhir';

export type PredikatAkreditasi = 'A' | 'B' | 'C' | 'TT';

export type KomponenId = 1 | 2 | 3;

export interface IndikatorItem {
  id: string;
  label: string;
}

export interface ButirDefinition {
  id: string; // e.g. 'butir-1'
  number: number; // 1..14
  komponenId: KomponenId;
  komponenNama: string;
  judulSingkat: string;
  redaksi: string;
  metodePenggalian: JenisPembuktian[];
  indikator: IndikatorItem[];
  buktiDisarankan: string[];
  panduanDeskripsiAsesi: string;
  rubrikSkor: Record<1 | 2 | 3 | 4, string>;
}

export interface PrasyaratItem {
  id: string;
  kode: string;
  judul: string;
  dasarHukum: string;
  deskripsi: string;
}

export interface SchoolProfile {
  namaSekolah: string;
  npsn: string;
  statusSekolah: StatusSekolah;
  alamat: string;
  kecamatan: string;
  kabupatenKota: string;
  provinsi: string;
  kepalaSekolah: string;
  nipKepalaSekolah: string;
  ketuaTimAkreditasi: string;
  tahunPelajaran: string;
  targetAkreditasi: TargetAkreditasi;
  kurikulumBerlaku: KurikulumBerlaku;
  jumlahRombel: number;
  jumlahSiswa: number;
  jumlahGuru: number;
  prasyaratCompletedIds: string[];
  raporLiterasi: number;
  raporNumerasi: number;
  raporKarakter: number;
  raporIklimKeamanan: number;
  raporIklimKebinekaan: number;
  raporKualitasPembelajaran: number;
}

export interface ButirAssessment {
  id: string; // 'butir-1' .. 'butir-14'
  butirNumber: number;
  skor: 1 | 2 | 3 | 4;
  deskripsiKinerja: string;
  checkedIndikatorIds: string[];
  catatanPersiapan: string;
  status: StatusButir;
  updatedAtIso: string;
}

export interface DokumenBukti {
  id: string;
  judul: string;
  butirId: string;
  jenisPembuktian: JenisPembuktian;
  nomorArsip: string;
  tautan: string;
  penanggungJawab: string;
  tanggalDokumen: string;
  status: StatusDokumen;
  catatan: string;
}

export interface RencanaTindakLanjut {
  id: string;
  judul: string;
  butirId: string;
  prioritas: PrioritasRtl;
  penanggungJawab: string;
  tenggat: string;
  status: StatusRtl;
  catatan: string;
}

export interface JadwalVisitasi {
  id: string;
  hari: HariVisitasi;
  waktu: string;
  kegiatan: string;
  metode: MetodeVisitasi;
  narasumber: string;
  lokasi: string;
  siap: boolean;
}

export interface AccreditationWorkspaceState {
  school: SchoolProfile;
  assessments: Record<string, ButirAssessment>;
  dokumenList: DokumenBukti[];
  rtlList: RencanaTindakLanjut[];
  visitasiList: JadwalVisitasi[];
}

export interface KomponenScoreSummary {
  komponenId: KomponenId;
  nama: string;
  bobotPersen: number;
  rataRataSkor: number;
  nilaiSkala100: number;
  butirCount: number;
  butirSiapCount: number;
  indikatorTerpenuhi: number;
  indikatorTotal: number;
}

export interface AccreditationResult {
  nilaiKomponen1: KomponenScoreSummary;
  nilaiKomponen2: KomponenScoreSummary;
  nilaiKomponen3: KomponenScoreSummary;
  nilaiRaporPendidikan: number;
  bobotRaporPersen: number;
  nilaiAkhir: number;
  predikat: PredikatAkreditasi;
  labelPredikat: string;
  prasyaratTerpenuhi: number;
  prasyaratTotal: number;
  semuaPrasyaratTerpenuhi: boolean;
  butirSiapSispena: number;
  dokumenLengkap: number;
  dokumenTotal: number;
  rtlSelesai: number;
  rtlTotal: number;
  visitasiSiap: number;
  visitasiTotal: number;
  kesiapanPersen: number;
}

export const FIELD_LIMITS = {
  namaSekolah: { min: 2, max: 140 },
  npsnPattern: /^[0-9]{8}$/,
  alamat: { min: 3, max: 240 },
  wilayah: { min: 2, max: 100 },
  namaOrang: { min: 2, max: 120 },
  nip: { max: 30 },
  tahunPelajaran: { min: 4, max: 20 },
  deskripsiKinerja: { max: 4000 },
  catatanPersiapan: { max: 1000 },
  judulDokumen: { min: 2, max: 180 },
  nomorArsip: { max: 80 },
  tautan: { max: 500 },
  penanggungJawab: { min: 2, max: 100 },
  catatanShort: { max: 500 },
  waktuVisitasi: { min: 3, max: 40 },
  narasumber: { max: 140 },
  lokasi: { max: 100 },
} as const;
