import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Download,
  Plus,
  Printer,
  Trash2,
} from 'lucide-react';
import { BUTIR_INSTRUMEN_2024 } from '../data/banPdm2024';
import type {
  AccreditationResult,
  AccreditationWorkspaceState,
  HariVisitasi,
  JadwalVisitasi,
  MetodeVisitasi,
  PrioritasRtl,
  RencanaTindakLanjut,
  StatusRtl,
} from '../types/accreditation';
import { validateRtlInput, validateVisitasiInput } from '../utils/scoring';

interface VisitasiRtlViewProps {
  state: AccreditationWorkspaceState;
  result: AccreditationResult;
  onSaveRtl: (rtl: RencanaTindakLanjut, isNew: boolean) => Promise<void> | void;
  onDeleteRtl: (rtlId: string) => Promise<void> | void;
  onSaveVisitasi: (vis: JadwalVisitasi, isNew: boolean) => Promise<void> | void;
  onDeleteVisitasi: (visId: string) => Promise<void> | void;
}

type SubTab = 'simulasi' | 'visitasi' | 'rtl';

export function VisitasiRtlView({
  state,
  result,
  onSaveRtl,
  onDeleteRtl,
  onSaveVisitasi,
  onDeleteVisitasi,
}: VisitasiRtlViewProps) {
  const [subTab, setSubTab] = useState<SubTab>('simulasi');

  // RTL form state
  const [rtlJudul, setRtlJudul] = useState('');
  const [rtlButirId, setRtlButirId] = useState('butir-1');
  const [rtlPrioritas, setRtlPrioritas] = useState<PrioritasRtl>('Tinggi');
  const [rtlPj, setRtlPj] = useState('');
  const [rtlTenggat, setRtlTenggat] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [rtlCatatan, setRtlCatatan] = useState('');
  const [rtlError, setRtlError] = useState<string | null>(null);

  // Visitasi form state
  const [visHari, setVisHari] = useState<HariVisitasi>('Hari 1');
  const [visWaktu, setVisWaktu] = useState('');
  const [visKegiatan, setVisKegiatan] = useState('');
  const [visMetode, setVisMetode] = useState<MetodeVisitasi>('Observasi');
  const [visNarasumber, setVisNarasumber] = useState('');
  const [visLokasi, setVisLokasi] = useState('');
  const [visError, setVisError] = useState<string | null>(null);

  const handleAddRtl = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Omit<RencanaTindakLanjut, 'id'> = {
      judul: rtlJudul,
      butirId: rtlButirId,
      prioritas: rtlPrioritas,
      penanggungJawab: rtlPj,
      tenggat: rtlTenggat,
      status: 'Terjadwal',
      catatan: rtlCatatan,
    };
    const err = validateRtlInput(payload);
    if (err) {
      setRtlError(err);
      return;
    }
    setRtlError(null);
    await onSaveRtl({ id: `rtl-${Date.now()}`, ...payload }, true);
    setRtlJudul('');
    setRtlPj('');
    setRtlCatatan('');
  };

  const handleAddVisitasi = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Omit<JadwalVisitasi, 'id'> = {
      hari: visHari,
      waktu: visWaktu,
      kegiatan: visKegiatan,
      metode: visMetode,
      narasumber: visNarasumber,
      lokasi: visLokasi,
      siap: false,
    };
    const err = validateVisitasiInput(payload);
    if (err) {
      setVisError(err);
      return;
    }
    setVisError(null);
    await onSaveVisitasi({ id: `vis-${Date.now()}`, ...payload }, true);
    setVisWaktu('');
    setVisKegiatan('');
    setVisNarasumber('');
    setVisLokasi('');
  };

  const handleExportJson = () => {
    const exportPayload = {
      dieksportPada: new Date().toISOString(),
      regulasi: 'Kepmendikbudristek No. 246/O/2024 (BAN-PDM)',
      hasilSimulasi: result,
      dataSekolah: state,
    };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rekap-akreditasi-${state.school.npsn}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Simulasi Nilai, Visitasi Asesor & RTL
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Perhitungan peringkat akreditasi BAN-PDM 2024, jadwal simulasi visitasi 2 hari, dan tindak lanjut perbaikan sekolah.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Ekspor JSON</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Ringkasan</span>
          </button>
        </div>
      </div>

      {/* Segmented Tabs */}
      <div
        role="tablist"
        aria-label="Submenu Simulasi, Visitasi, dan RTL"
        className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg no-print"
      >
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'simulasi'}
          onClick={() => setSubTab('simulasi')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
            subTab === 'simulasi'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Simulasi Nilai & Peringkat
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'visitasi'}
          onClick={() => setSubTab('visitasi')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
            subTab === 'visitasi'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Agenda Visitasi Asesor ({result.visitasiSiap}/{result.visitasiTotal})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'rtl'}
          onClick={() => setSubTab('rtl')}
          className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
            subTab === 'rtl'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Rencana Tindak Lanjut ({result.rtlSelesai}/{result.rtlTotal})
        </button>
      </div>

      {/* TAB 1: SIMULASI NILAI */}
      {subTab === 'simulasi' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Hasil Simulasi Evaluasi Diri · {state.school.namaSekolah}
                </p>
                <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                  {result.labelPredikat}
                </h2>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold font-mono tabular-nums text-blue-700">
                  {result.nilaiAkhir.toFixed(1)}
                </span>
                <span className="text-sm font-mono text-slate-500">/ 100</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-2.5 pr-4">Komponen Penilaian</th>
                    <th className="py-2.5 px-4 text-right">Bobot</th>
                    <th className="py-2.5 px-4 text-right">Skor Rata-rata</th>
                    <th className="py-2.5 px-4 text-right">Nilai (0–100)</th>
                    <th className="py-2.5 pl-4 text-right">Kontribusi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    result.nilaiKomponen1,
                    result.nilaiKomponen2,
                    result.nilaiKomponen3,
                  ].map((k) => {
                    const contrib = (k.nilaiSkala100 * k.bobotPersen) / 100;
                    return (
                      <tr key={k.komponenId}>
                        <td className="py-3 pr-4">
                          <span className="font-semibold text-slate-900">
                            Komponen {k.komponenId}: {k.nama}
                          </span>
                          <p className="text-xs text-slate-500">
                            {k.butirCount} Butir Instrumen · {k.indikatorTerpenuhi}/{k.indikatorTotal} indikator
                          </p>
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">
                          {k.bobotPersen}%
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums">
                          {k.rataRataSkor.toFixed(1)} / 4.0
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold">
                          {k.nilaiSkala100.toFixed(1)}
                        </td>
                        <td className="py-3 pl-4 text-right font-mono tabular-nums font-bold text-slate-900">
                          {contrib.toFixed(1)}
                        </td>
                      </tr>
                    );
                  })}
                  <tr>
                    <td className="py-3 pr-4">
                      <span className="font-semibold text-slate-900">
                        Komponen 4: Hasil Pembelajaran & Iklim (Rapor Pendidikan)
                      </span>
                      <p className="text-xs text-slate-500">
                        Rata-rata 6 indikator ANBK SD (Literasi, Numerasi, Karakter, Kualitas Belajar, Keamanan, Kebinekaan)
                      </p>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      {result.bobotRaporPersen}%
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums">
                      -
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold">
                      {result.nilaiRaporPendidikan.toFixed(1)}
                    </td>
                    <td className="py-3 pl-4 text-right font-mono tabular-nums font-bold text-slate-900">
                      {(
                        (result.nilaiRaporPendidikan * result.bobotRaporPersen) /
                        100
                      ).toFixed(1)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Tabel Ambang Batas Peringkat */}
            <div className="pt-4 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                {
                  kode: 'A',
                  nama: 'Unggul',
                  rentang: '91,0 – 100,0',
                  active: result.predikat === 'A',
                },
                {
                  kode: 'B',
                  nama: 'Baik',
                  rentang: '81,0 – 90,9',
                  active: result.predikat === 'B',
                },
                {
                  kode: 'C',
                  nama: 'Cukup',
                  rentang: '71,0 – 80,9',
                  active: result.predikat === 'C',
                },
                {
                  kode: 'TT',
                  nama: 'Tidak Terakreditasi',
                  rentang: '< 71,0',
                  active: result.predikat === 'TT',
                },
              ].map((tier) => (
                <div
                  key={tier.kode}
                  className={`p-3 rounded-lg border ${
                    tier.active
                      ? 'border-blue-700 bg-blue-50/70'
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <p className="font-bold text-slate-900">
                    Peringkat {tier.kode} ({tier.nama})
                  </p>
                  <p className="font-mono tabular-nums text-slate-600 mt-0.5">
                    Nilai Akhir {tier.rentang}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VISITASI ASESOR */}
      {subTab === 'visitasi' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              Tambah Agenda Simulasi Visitasi
            </h2>
            <form onSubmit={handleAddVisitasi} className="space-y-3">
              {visError && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-800 text-xs rounded-lg px-3 py-2"
                >
                  {visError}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <select
                  aria-label="Hari visitasi"
                  value={visHari}
                  onChange={(e) => setVisHari(e.target.value as HariVisitasi)}
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                >
                  <option value="Hari 1">Hari 1</option>
                  <option value="Hari 2">Hari 2</option>
                </select>
                <input
                  type="text"
                  aria-label="Waktu agenda"
                  placeholder="08.00 - 09.30"
                  value={visWaktu}
                  onChange={(e) => setVisWaktu(e.target.value)}
                  className="px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  aria-label="Nama kegiatan visitasi"
                  placeholder="Kegiatan observasi / wawancara..."
                  value={visKegiatan}
                  onChange={(e) => setVisKegiatan(e.target.value)}
                  className="lg:col-span-2 px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
                <select
                  aria-label="Metode penggalian data"
                  value={visMetode}
                  onChange={(e) =>
                    setVisMetode(e.target.value as MetodeVisitasi)
                  }
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                >
                  <option value="Observasi">Observasi</option>
                  <option value="Wawancara">Wawancara</option>
                  <option value="Telaah Dokumen">Telaah Dokumen</option>
                  <option value="Temu Awal & Akhir">Temu Awal & Akhir</option>
                </select>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  aria-label="Narasumber atau petugas"
                  placeholder="Narasumber / petugas (mis. Kepala Sekolah & Komite)"
                  value={visNarasumber}
                  onChange={(e) => setVisNarasumber(e.target.value)}
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  aria-label="Lokasi kegiatan"
                  placeholder="Lokasi (mis. Ruang Kelas V-A / Perpustakaan)"
                  value={visLokasi}
                  onChange={(e) => setVisLokasi(e.target.value)}
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
            </form>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {state.visitasiList.map((vis) => (
              <div
                key={vis.id}
                className="p-4 flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    aria-pressed={vis.siap}
                    aria-label={`Tandai agenda ${vis.kegiatan} siap`}
                    onClick={() =>
                      onSaveVisitasi({ ...vis, siap: !vis.siap }, false)
                    }
                    className="mt-0.5 text-slate-400 hover:text-blue-700"
                  >
                    {vis.siap ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300" />
                    )}
                  </button>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-800">
                        {vis.hari}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{vis.waktu}</span>
                      <span aria-hidden="true">·</span>
                      <span>{vis.metode}</span>
                      {vis.lokasi && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{vis.lokasi}</span>
                        </>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-slate-900">
                      {vis.kegiatan}
                    </p>
                    {vis.narasumber && (
                      <p className="text-xs text-slate-600">
                        Pihak Terlibat: {vis.narasumber}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-xs font-semibold ${
                      vis.siap ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {vis.siap ? 'Siap' : 'Persiapan'}
                  </span>
                  <button
                    type="button"
                    aria-label={`Hapus agenda ${vis.kegiatan}`}
                    onClick={() => onDeleteVisitasi(vis.id)}
                    className="p-1.5 text-slate-400 hover:text-red-700 rounded-lg hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: RENCANA TINDAK LANJUT (RTL) */}
      {subTab === 'rtl' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              Tambah Rencana Tindak Lanjut (RTL)
            </h2>
            <form onSubmit={handleAddRtl} className="space-y-3">
              {rtlError && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-800 text-xs rounded-lg px-3 py-2"
                >
                  {rtlError}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <input
                  type="text"
                  aria-label="Judul rencana tindak lanjut"
                  placeholder="Judul tugas perbaikan..."
                  value={rtlJudul}
                  onChange={(e) => setRtlJudul(e.target.value)}
                  className="lg:col-span-2 px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
                <select
                  aria-label="Butir terkait RTL"
                  value={rtlButirId}
                  onChange={(e) => setRtlButirId(e.target.value)}
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                >
                  {BUTIR_INSTRUMEN_2024.map((b) => (
                    <option key={b.id} value={b.id}>
                      Butir {b.number}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Prioritas RTL"
                  value={rtlPrioritas}
                  onChange={(e) =>
                    setRtlPrioritas(e.target.value as PrioritasRtl)
                  }
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                >
                  <option value="Tinggi">Prioritas Tinggi</option>
                  <option value="Sedang">Prioritas Sedang</option>
                  <option value="Rendah">Prioritas Rendah</option>
                </select>
                <input
                  type="date"
                  aria-label="Tenggat waktu RTL"
                  value={rtlTenggat}
                  onChange={(e) => setRtlTenggat(e.target.value)}
                  className="px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah RTL</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  aria-label="Penanggung jawab RTL"
                  placeholder="Penanggung jawab (mis. Bendahara BOS)"
                  value={rtlPj}
                  onChange={(e) => setRtlPj(e.target.value)}
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
                <input
                  type="text"
                  aria-label="Catatan pelaksanaan RTL"
                  placeholder="Catatan langkah pelaksanaan (opsional)"
                  value={rtlCatatan}
                  onChange={(e) => setRtlCatatan(e.target.value)}
                  className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>
            </form>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {state.rtlList.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Belum ada item Rencana Tindak Lanjut.
              </div>
            ) : (
              state.rtlList.map((rtl) => {
                const butirDef = BUTIR_INSTRUMEN_2024.find(
                  (b) => b.id === rtl.butirId
                );
                return (
                  <div
                    key={rtl.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-semibold text-slate-700">
                          Butir {butirDef?.number ?? '-'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`font-semibold ${
                            rtl.prioritas === 'Tinggi'
                              ? 'text-red-700'
                              : rtl.prioritas === 'Sedang'
                                ? 'text-amber-700'
                                : 'text-slate-600'
                          }`}
                        >
                          Prioritas {rtl.prioritas}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>PJ: {rtl.penanggungJawab}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          Tenggat {rtl.tenggat}
                        </span>
                      </div>
                      <p
                        className={`text-sm font-semibold ${
                          rtl.status === 'Selesai'
                            ? 'line-through text-slate-400'
                            : 'text-slate-900'
                        }`}
                      >
                        {rtl.judul}
                      </p>
                      {rtl.catatan && (
                        <p className="text-xs text-slate-600">{rtl.catatan}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        aria-label={`Ubah status RTL ${rtl.judul}`}
                        value={rtl.status}
                        onChange={(e) =>
                          onSaveRtl(
                            { ...rtl, status: e.target.value as StatusRtl },
                            false
                          )
                        }
                        className="px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-lg"
                      >
                        <option value="Terjadwal">Terjadwal</option>
                        <option value="Berjalan">Berjalan</option>
                        <option value="Selesai">Selesai</option>
                      </select>
                      <button
                        type="button"
                        aria-label={`Hapus RTL ${rtl.judul}`}
                        onClick={() => onDeleteRtl(rtl.id)}
                        className="p-1.5 text-slate-400 hover:text-red-700 rounded-lg hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
