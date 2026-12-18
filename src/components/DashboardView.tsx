import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  FolderOpen,
  ShieldCheck,
} from 'lucide-react';
import { BUTIR_INSTRUMEN_2024 } from '../data/banPdm2024';
import type {
  AccreditationResult,
  AccreditationWorkspaceState,
} from '../types/accreditation';

export type AppSection =
  | 'ringkasan'
  | 'profil'
  | 'instrumen'
  | 'dokumen'
  | 'visitasi';

interface DashboardViewProps {
  state: AccreditationWorkspaceState;
  result: AccreditationResult;
  onNavigate: (section: AppSection, options?: { butirId?: string }) => void;
}

export function DashboardView({
  state,
  result,
  onNavigate,
}: DashboardViewProps) {
  const { school, dokumenList, rtlList } = state;

  const komponenList = [
    result.nilaiKomponen1,
    result.nilaiKomponen2,
    result.nilaiKomponen3,
  ];

  const pendingDokumen = dokumenList
    .filter((d) => d.status !== 'Lengkap')
    .slice(0, 4);
  const activeRtl = rtlList
    .filter((r) => r.status !== 'Selesai')
    .slice(0, 4);

  const predikatColorClass =
    result.predikat === 'A'
      ? 'text-emerald-700'
      : result.predikat === 'B'
        ? 'text-blue-700'
        : result.predikat === 'C'
          ? 'text-amber-700'
          : 'text-red-700';

  return (
    <div className="space-y-8">
      {/* Peringatan Prasyarat jika belum lengkap */}
      {!result.semuaPrasyaratTerpenuhi && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-amber-950">
                Prasyarat Wajib Akreditasi Belum Lengkap ({result.prasyaratTerpenuhi}/{result.prasyaratTotal})
              </h2>
              <p className="text-sm text-amber-800 mt-0.5">
                Sesuai pedoman BAN-PDM, seluruh 6 prasyarat (termasuk KSP, Dapodik, dan SK TPPK) wajib terpenuhi sebelum pengajuan Sispena.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('profil')}
            className="px-4 py-2 text-sm font-semibold text-amber-950 bg-white border border-amber-300 rounded-lg hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            Lengkapi Prasyarat
          </button>
        </div>
      )}

      {/* Hero Ringkasan Nilai & Kesiapan */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>Kepmendikbudristek No. 246/O/2024</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">NPSN {school.npsn}</span>
              <span aria-hidden="true">·</span>
              <span>TP {school.tahunPelajaran}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              {school.namaSekolah}
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
              {school.alamat}, {school.kecamatan}, {school.kabupatenKota} · Kepala Sekolah: {school.kepalaSekolah} · Target Peringkat {school.targetAkreditasi}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('instrumen')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Kelola 14 Butir Instrumen</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dokumen')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
              >
                <FolderOpen className="w-4 h-4" />
                <span>Buka Bank Bukti</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 pt-4 lg:pt-0 lg:border-l lg:border-slate-200 lg:pl-8">
            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500">
                Estimasi Nilai Akhir
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-slate-900 font-mono tabular-nums">
                  {result.nilaiAkhir.toFixed(1)}
                </span>
                <span className="text-sm text-slate-400 font-mono">/ 100</span>
              </div>
              <p className={`text-sm font-semibold ${predikatColorClass}`}>
                {result.labelPredikat}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-medium text-slate-500">
                Kesiapan Administrasi
              </p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-slate-900 font-mono tabular-nums">
                  {result.kesiapanPersen}%
                </span>
              </div>
              <p className="text-xs text-slate-600">
                {result.butirSiapSispena}/14 Butir Siap Sispena
              </p>
            </div>
          </div>
        </div>

        {/* 4 KPI Strip di bawah Hero */}
        <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="text-xs text-slate-500">Prasyarat Wajib</p>
            <p className="text-xl font-bold text-slate-900 font-mono tabular-nums">
              {result.prasyaratTerpenuhi} / {result.prasyaratTotal}
            </p>
            <p className="text-xs text-slate-600">
              {result.semuaPrasyaratTerpenuhi ? 'Semua lengkap' : 'Perlu dilengkapi'}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-500">Butir Siap Sispena</p>
            <p className="text-xl font-bold text-slate-900 font-mono tabular-nums">
              {result.butirSiapSispena} / 14
            </p>
            <p className="text-xs text-slate-600">
              3 Komponen BAN-PDM
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-500">Dokumen Bukti Lengkap</p>
            <p className="text-xl font-bold text-slate-900 font-mono tabular-nums">
              {result.dokumenLengkap} / {result.dokumenTotal}
            </p>
            <p className="text-xs text-slate-600">
              {result.dokumenTotal - result.dokumenLengkap} perlu ditindaklanjuti
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-500">Kesiapan Visitasi & RTL</p>
            <p className="text-xl font-bold text-slate-900 font-mono tabular-nums">
              {result.visitasiSiap}/{result.visitasiTotal} · {result.rtlSelesai}/{result.rtlTotal}
            </p>
            <p className="text-xs text-slate-600">
              Agenda siap · RTL selesai
            </p>
          </div>
        </div>
      </section>

      {/* Rekap 3 Komponen Utama + Rapor Pendidikan */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Capaian Per Komponen Akreditasi
            </h2>
            <p className="text-sm text-slate-600">
              Rekapitulasi nilai evaluasi diri 14 butir dan integrasi Rapor Pendidikan (ANBK SD).
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('visitasi')}
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
          >
            Lihat Simulasi Bobot
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {komponenList.map((komp) => {
            const pct = Math.round(komp.nilaiSkala100);
            return (
              <div
                key={komp.komponenId}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <span>
                      Komponen {komp.komponenId} · Bobot {komp.bobotPersen}%
                    </span>
                    <span className="font-mono tabular-nums font-medium text-slate-700">
                      {komp.butirSiapCount}/{komp.butirCount} Butir Siap
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 leading-snug">
                    {komp.nama}
                  </h3>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-slate-500">
                      Indikator Terpenuhi: {komp.indikatorTerpenuhi}/{komp.indikatorTotal}
                    </span>
                    <span className="text-lg font-bold text-slate-900 font-mono tabular-nums">
                      {komp.nilaiSkala100.toFixed(1)}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-700 rounded-full transition-all"
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}

          {/* Rapor Pendidikan Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                <span>
                  Hasil Belajar & Rapor Pendidikan · Bobot {result.bobotRaporPersen}%
                </span>
                <span className="font-mono tabular-nums font-medium text-slate-700">
                  6 Indikator ANBK
                </span>
              </div>
              <h3 className="text-base font-semibold text-slate-900 leading-snug">
                Kompetensi Hasil Pembelajaran Lulusan & Iklim Rapor Pendidikan
              </h3>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-500">
                  Literasi {school.raporLiterasi} · Numerasi {school.raporNumerasi} · Karakter {school.raporKarakter}
                </span>
                <span className="text-lg font-bold text-slate-900 font-mono tabular-nums">
                  {result.nilaiRaporPendidikan.toFixed(1)}
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600 rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, Math.round(result.nilaiRaporPendidikan))}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daftar Prioritas Dokumen & RTL */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dokumen Perlu Dilengkapi */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-slate-500" />
              <h2 className="text-base font-bold text-slate-900">
                Bukti Dukung Perlu Tindak Lanjut
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('dokumen')}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
            >
              Semua Dokumen
            </button>
          </div>

          {pendingDokumen.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
              <p className="text-sm font-medium text-slate-700">
                Seluruh dokumen bukti telah berstatus Lengkap.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {pendingDokumen.map((dok) => {
                const butirDef = BUTIR_INSTRUMEN_2024.find(
                  (b) => b.id === dok.butirId
                );
                return (
                  <li
                    key={dok.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {dok.judul}
                      </p>
                      <p className="text-xs text-slate-500">
                        Butir {butirDef?.number ?? '-'} · {dok.jenisPembuktian} · PJ: {dok.penanggungJawab}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                        dok.status === 'Belum Ada'
                          ? 'text-red-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {dok.status}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Rencana Tindak Lanjut Aktif */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-slate-500" />
              <h2 className="text-base font-bold text-slate-900">
                Agenda Rencana Tindak Lanjut (RTL)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('visitasi')}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
            >
              Kelola RTL
            </button>
          </div>

          {activeRtl.length === 0 ? (
            <div className="py-8 text-center space-y-2">
              <ShieldCheck className="w-6 h-6 text-emerald-600 mx-auto" />
              <p className="text-sm font-medium text-slate-700">
                Semua rencana tindak lanjut telah diselesaikan.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {activeRtl.map((rtl) => {
                const butirDef = BUTIR_INSTRUMEN_2024.find(
                  (b) => b.id === rtl.butirId
                );
                return (
                  <li
                    key={rtl.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm font-medium text-slate-900 truncate">
                        {rtl.judul}
                      </p>
                      <p className="text-xs text-slate-500">
                        Butir {butirDef?.number ?? '-'} · {rtl.penanggungJawab} · Tenggat{' '}
                        <span className="font-mono tabular-nums">{rtl.tenggat}</span>
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                        rtl.prioritas === 'Tinggi'
                          ? 'text-red-700'
                          : rtl.prioritas === 'Sedang'
                            ? 'text-amber-700'
                            : 'text-slate-600'
                      }`}
                    >
                      Prioritas {rtl.prioritas}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
