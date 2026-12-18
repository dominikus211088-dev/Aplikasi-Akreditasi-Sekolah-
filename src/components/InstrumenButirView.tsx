import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  FilePlus2,
  Save,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  BUTIR_INSTRUMEN_2024,
  KOMPONEN_METADATA,
} from '../data/banPdm2024';
import type {
  ButirAssessment,
  DokumenBukti,
  KomponenId,
  StatusButir,
} from '../types/accreditation';

interface InstrumenButirViewProps {
  assessments: Record<string, ButirAssessment>;
  dokumenList: DokumenBukti[];
  initialButirId?: string | null;
  onSaveButir: (updated: ButirAssessment) => Promise<void> | void;
  onAddBuktiForButir: (butirId: string) => void;
}

export function InstrumenButirView({
  assessments,
  dokumenList,
  initialButirId,
  onSaveButir,
  onAddBuktiForButir,
}: InstrumenButirViewProps) {
  const [komponenFilter, setKomponenFilter] = useState<'all' | KomponenId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | StatusButir>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeButirId, setActiveButirId] = useState<string>(
    initialButirId || 'butir-1'
  );

  useEffect(() => {
    if (initialButirId) {
      setActiveButirId(initialButirId);
    }
  }, [initialButirId]);

  const filteredButir = useMemo(() => {
    return BUTIR_INSTRUMEN_2024.filter((def) => {
      if (komponenFilter !== 'all' && def.komponenId !== komponenFilter) {
        return false;
      }
      const assess = assessments[def.id];
      if (statusFilter !== 'all' && assess?.status !== statusFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          def.judulSingkat.toLowerCase().includes(q) ||
          def.redaksi.toLowerCase().includes(q) ||
          `butir ${def.number}`.includes(q)
        );
      }
      return true;
    });
  }, [assessments, komponenFilter, statusFilter, searchQuery]);

  const activeDef =
    BUTIR_INSTRUMEN_2024.find((b) => b.id === activeButirId) ??
    BUTIR_INSTRUMEN_2024[0];

  const savedAssessment = assessments[activeDef.id];
  const [draft, setDraft] = useState<ButirAssessment>(savedAssessment);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    setDraft(assessments[activeDef.id]);
    setSavedNotice(null);
  }, [activeDef.id, assessments]);

  const linkedDocs = useMemo(
    () => dokumenList.filter((d) => d.butirId === activeDef.id),
    [dokumenList, activeDef.id]
  );

  const toggleIndikator = (indId: string) => {
    setSavedNotice(null);
    setDraft((prev) => {
      const exists = prev.checkedIndikatorIds.includes(indId);
      const nextIds = exists
        ? prev.checkedIndikatorIds.filter((id) => id !== indId)
        : [...prev.checkedIndikatorIds, indId];
      return { ...prev, checkedIndikatorIds: nextIds };
    });
  };

  const applyDraftTemplate = () => {
    const checkedLabels = activeDef.indikator
      .filter((i) => draft.checkedIndikatorIds.includes(i.id))
      .map((i) => i.label.replace(/\.$/, ''));
    const pointsText =
      checkedLabels.length > 0
        ? checkedLabels.join('; ')
        : activeDef.indikator.map((i) => i.label.replace(/\.$/, '')).join('; ');
    const template = `Pada ${activeDef.judulSingkat} (Butir ${activeDef.number}), satuan pendidikan telah melaksanakan praktik nyata meliputi: ${pointsText}. Bukti pelaksanaan terdokumentasi melalui ${activeDef.buktiDisarankan[0]} dan diverifikasi dalam kegiatan pembelajaran harian di seluruh rombongan belajar.`;
    setDraft((prev) => ({
      ...prev,
      deskripsiKinerja: template.slice(0, 4000),
      status: prev.status === 'Belum Diisi' ? 'Draf' : prev.status,
    }));
    setSavedNotice(null);
  };

  const handleSave = async () => {
    const toSave: ButirAssessment = {
      ...draft,
      updatedAtIso: new Date().toISOString(),
    };
    await onSaveButir(toSave);
    setSavedNotice(
      `Evaluasi Butir ${activeDef.number} berhasil disimpan (${toSave.status}).`
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Instrumen 14 Butir Akreditasi SD (BAN-PDM 2024)
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Evaluasi diri berbasis kinerja sesuai Kepmendikbudristek No. 246/O/2024, lengkap dengan indikator pembuktian dan draf Deskripsi Kinerja Asesi untuk Sispena.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter komponen instrumen"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={komponenFilter === 'all'}
            onClick={() => setKomponenFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              komponenFilter === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Semua (14)
          </button>
          {([1, 2, 3] as KomponenId[]).map((kId) => (
            <button
              key={kId}
              type="button"
              role="tab"
              aria-selected={komponenFilter === kId}
              onClick={() => setKomponenFilter(kId)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                komponenFilter === kId
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Komponen {kId}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              aria-label="Cari butir instrumen"
              placeholder="Cari butir atau kata kunci..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
            />
          </div>
          <select
            aria-label="Filter status pengisian butir"
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value as 'all' | StatusButir)
            }
            className="px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            <option value="all">Semua Status</option>
            <option value="Siap Sispena">Siap Sispena</option>
            <option value="Draf">Draf</option>
            <option value="Belum Diisi">Belum Diisi</option>
          </select>
        </div>
      </div>

      {/* Master-Detail Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Daftar Butir Kiri */}
        <div className="lg:col-span-4 lg:sticky lg:top-6 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700">
              Daftar Butir Instrumen ({filteredButir.length})
            </span>
            <span className="text-xs text-slate-500 font-mono">Skor 1–4</span>
          </div>
          {filteredButir.length === 0 ? (
            <div className="p-6 text-center text-sm text-slate-500">
              Tidak ada butir yang sesuai filter pencarian.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 max-h-[680px] overflow-y-auto">
              {filteredButir.map((def) => {
                const assess = assessments[def.id];
                const isSelected = def.id === activeDef.id;
                const docCount = dokumenList.filter(
                  (d) => d.butirId === def.id
                ).length;

                return (
                  <li key={def.id}>
                    <button
                      type="button"
                      onClick={() => setActiveButirId(def.id)}
                      className={`w-full text-left px-4 py-3.5 transition-colors flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'bg-blue-50/70'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono font-semibold text-slate-800">
                            Butir {def.number}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>Komp. {def.komponenId}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {docCount} Bukti
                          </span>
                        </div>
                        <p
                          className={`text-sm font-semibold leading-snug ${
                            isSelected ? 'text-blue-900' : 'text-slate-900'
                          }`}
                        >
                          {def.judulSingkat}
                        </p>
                        <p
                          className={`text-xs font-medium ${
                            assess?.status === 'Siap Sispena'
                              ? 'text-emerald-700'
                              : assess?.status === 'Draf'
                                ? 'text-amber-700'
                                : 'text-slate-500'
                          }`}
                        >
                          {assess?.status ?? 'Belum Diisi'}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums text-sm font-bold text-slate-900 shrink-0">
                        {assess?.skor ?? 1}/4
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Editor Butir Kanan */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          {/* Header Butir Aktif */}
          <div className="space-y-2 pb-5 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-semibold text-blue-700">
                Butir {activeDef.number} dari 14
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Komponen {activeDef.komponenId}:{' '}
                {KOMPONEN_METADATA[activeDef.komponenId].nama}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 leading-snug">
              {activeDef.redaksi}
            </h2>
            <p className="text-xs text-slate-600">
              Metode Penggalian Data Asesor:{' '}
              <span className="font-semibold text-slate-800">
                {activeDef.metodePenggalian.join(' · ')}
              </span>
            </p>
          </div>

          {savedNotice && (
            <div
              role="status"
              className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-lg px-4 py-3"
            >
              {savedNotice}
            </div>
          )}

          {/* 1. Checklist Indikator Pembuktian */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Indikator Kinerja & Pembuktian
              </h3>
              <span className="text-xs font-mono tabular-nums text-slate-600">
                {draft.checkedIndikatorIds.length}/{activeDef.indikator.length} Terpenuhi
              </span>
            </div>
            <ul className="space-y-2">
              {activeDef.indikator.map((ind) => {
                const checked = draft.checkedIndikatorIds.includes(ind.id);
                return (
                  <li key={ind.id}>
                    <button
                      type="button"
                      onClick={() => toggleIndikator(ind.id)}
                      aria-pressed={checked}
                      className="w-full text-left p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors flex items-start gap-3"
                    >
                      {checked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                      )}
                      <span className="text-sm text-slate-800 leading-relaxed">
                        {ind.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* 2. Skor Asesmen Diri (1-4) & Rubrik */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-slate-900">
              Penilaian Diri Sekolah (Skala 1–4)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {([1, 2, 3, 4] as const).map((level) => {
                const active = draft.skor === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => {
                      setSavedNotice(null);
                      setDraft((prev) => ({ ...prev, skor: level }));
                    }}
                    aria-pressed={active}
                    className={`text-left p-3.5 rounded-lg border transition-colors ${
                      active
                        ? 'border-blue-700 bg-blue-50/60'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-xs font-bold font-mono ${
                          active ? 'text-blue-800' : 'text-slate-700'
                        }`}
                      >
                        Skor {level}
                      </span>
                      <span className="text-xs text-slate-500">
                        {level === 4
                          ? 'Sangat Baik'
                          : level === 3
                            ? 'Baik'
                            : level === 2
                              ? 'Cukup'
                              : 'Perlu Pembinaan'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {activeDef.rubrikSkor[level]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Deskripsi Kinerja Asesi (Format Sispena-PDM) */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="deskripsiKinerja"
                className="text-sm font-bold text-slate-900"
              >
                Deskripsi Kinerja Asesi (Untuk Unggah Sispena-PDM)
              </label>
              <button
                type="button"
                onClick={applyDraftTemplate}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Susun Kerangka Draf</span>
              </button>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg p-3">
              Panduan Penulisan: {activeDef.panduanDeskripsiAsesi}
            </p>
            <textarea
              id="deskripsiKinerja"
              rows={5}
              maxLength={4000}
              value={draft.deskripsiKinerja}
              onChange={(e) => {
                setSavedNotice(null);
                setDraft((prev) => ({
                  ...prev,
                  deskripsiKinerja: e.target.value,
                }));
              }}
              placeholder="Tuliskan narasi praktik nyata sekolah secara objektif disertai nama dokumen pendukung..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 leading-relaxed"
            />
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Disarankan 1–3 paragraf faktual sesuai bukti.</span>
              <span className="font-mono tabular-nums">
                {draft.deskripsiKinerja.length} / 4000 karakter
              </span>
            </div>
          </div>

          {/* 4. Catatan Persiapan & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="catatanPersiapan"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Catatan Tim Akreditasi / Tindak Lanjut Internal
              </label>
              <input
                id="catatanPersiapan"
                type="text"
                maxLength={1000}
                value={draft.catatanPersiapan}
                onChange={(e) => {
                  setSavedNotice(null);
                  setDraft((prev) => ({
                    ...prev,
                    catatanPersiapan: e.target.value,
                  }));
                }}
                placeholder="Mis. Lengkapi tanda tangan kepala sekolah pada lampiran..."
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="statusButir"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Status Kesiapan Butir
              </label>
              <select
                id="statusButir"
                value={draft.status}
                onChange={(e) => {
                  setSavedNotice(null);
                  setDraft((prev) => ({
                    ...prev,
                    status: e.target.value as StatusButir,
                  }));
                }}
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                <option value="Belum Diisi">Belum Diisi</option>
                <option value="Draf">Draf</option>
                <option value="Siap Sispena">Siap Sispena</option>
              </select>
            </div>
          </div>

          {/* 5. Bukti Disarankan & Dokumen Tertaut */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                Dokumen Bukti Tertaut ({linkedDocs.length})
              </h3>
              <button
                type="button"
                onClick={() => onAddBuktiForButir(activeDef.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap"
              >
                <FilePlus2 className="w-4 h-4" />
                <span>Tambah Bukti untuk Butir {activeDef.number}</span>
              </button>
            </div>

            <div className="text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-slate-700">
                Rekomendasi Bukti Pembuktian:
              </p>
              <ul className="list-disc pl-5 space-y-0.5">
                {activeDef.buktiDisarankan.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>

            {linkedDocs.length > 0 && (
              <ul className="divide-y divide-slate-100 border border-slate-200 rounded-lg px-3.5">
                {linkedDocs.map((docItem) => (
                  <li
                    key={docItem.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-800 truncate">
                        {docItem.judul}
                      </p>
                      <p className="text-slate-500">
                        {docItem.jenisPembuktian} · Arsip{' '}
                        <span className="font-mono">{docItem.nomorArsip || '-'}</span>
                      </p>
                    </div>
                    <span
                      className={`font-semibold whitespace-nowrap ${
                        docItem.status === 'Lengkap'
                          ? 'text-emerald-700'
                          : docItem.status === 'Perlu Revisi'
                            ? 'text-amber-700'
                            : 'text-red-700'
                      }`}
                    >
                      {docItem.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Simpan Footer */}
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Evaluasi Butir {activeDef.number}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
