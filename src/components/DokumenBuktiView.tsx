import React, { useEffect, useMemo, useState } from 'react';
import {
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { BUTIR_INSTRUMEN_2024 } from '../data/banPdm2024';
import type {
  DokumenBukti,
  JenisPembuktian,
  StatusDokumen,
} from '../types/accreditation';
import { validateDokumenInput } from '../utils/scoring';

interface DokumenBuktiViewProps {
  dokumenList: DokumenBukti[];
  preselectedButirId?: string | null;
  onClearPreselectedButir?: () => void;
  onSaveDokumen: (dok: DokumenBukti, isNew: boolean) => Promise<void> | void;
  onDeleteDokumen: (dokId: string) => Promise<void> | void;
}

const EMPTY_FORM: Omit<DokumenBukti, 'id'> = {
  judul: '',
  butirId: 'butir-1',
  jenisPembuktian: 'Telaah Dokumen',
  nomorArsip: '',
  tautan: '',
  penanggungJawab: '',
  tanggalDokumen: new Date().toISOString().slice(0, 10),
  status: 'Lengkap',
  catatan: '',
};

export function DokumenBuktiView({
  dokumenList,
  preselectedButirId,
  onClearPreselectedButir,
  onSaveDokumen,
  onDeleteDokumen,
}: DokumenBuktiViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [butirFilter, setButirFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | StatusDokumen>('all');
  const [jenisFilter, setJenisFilter] = useState<'all' | JenisPembuktian>('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<DokumenBukti, 'id'>>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedButirId) {
      setEditingId(null);
      setForm({ ...EMPTY_FORM, butirId: preselectedButirId });
      setFormError(null);
      setIsModalOpen(true);
      onClearPreselectedButir?.();
    }
  }, [preselectedButirId, onClearPreselectedButir]);

  const filteredDocs = useMemo(() => {
    return dokumenList.filter((doc) => {
      if (butirFilter !== 'all' && doc.butirId !== butirFilter) return false;
      if (statusFilter !== 'all' && doc.status !== statusFilter) return false;
      if (jenisFilter !== 'all' && doc.jenisPembuktian !== jenisFilter)
        return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          doc.judul.toLowerCase().includes(q) ||
          doc.nomorArsip.toLowerCase().includes(q) ||
          doc.penanggungJawab.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [dokumenList, butirFilter, statusFilter, jenisFilter, searchQuery]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (dok: DokumenBukti) => {
    setEditingId(dok.id);
    setForm({
      judul: dok.judul,
      butirId: dok.butirId,
      jenisPembuktian: dok.jenisPembuktian,
      nomorArsip: dok.nomorArsip,
      tautan: dok.tautan,
      penanggungJawab: dok.penanggungJawab,
      tanggalDokumen: dok.tanggalDokumen,
      status: dok.status,
      catatan: dok.catatan,
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateDokumenInput(form);
    if (err) {
      setFormError(err);
      return;
    }
    const isNew = editingId === null;
    const id = editingId ?? `dok-${Date.now()}`;
    await onSaveDokumen({ id, ...form }, isNew);
    setIsModalOpen(false);
  };

  const lengkapCount = dokumenList.filter((d) => d.status === 'Lengkap').length;
  const revisiCount = dokumenList.filter((d) => d.status === 'Perlu Revisi').length;
  const belumCount = dokumenList.filter((d) => d.status === 'Belum Ada').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Bank Bukti & Dokumen Akreditasi
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Inventarisasi artefak telaah dokumen, bukti observasi, wawancara, dan Rapor Pendidikan untuk unggah Sispena-PDM.
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Dokumen Bukti</span>
        </button>
      </div>

      {/* Ringkasan Angka */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <p className="text-xs text-slate-500">Total Bukti Terdaftar</p>
          <p className="text-xl font-bold font-mono tabular-nums text-slate-900">
            {dokumenList.length}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Berstatus Lengkap</p>
          <p className="text-xl font-bold font-mono tabular-nums text-emerald-700">
            {lengkapCount}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Perlu Revisi</p>
          <p className="text-xl font-bold font-mono tabular-nums text-amber-700">
            {revisiCount}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Belum Ada</p>
          <p className="text-xl font-bold font-mono tabular-nums text-red-700">
            {belumCount}
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            aria-label="Cari dokumen bukti"
            placeholder="Cari judul, arsip, atau PJ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
          />
        </div>

        <select
          aria-label="Filter berdasarkan butir"
          value={butirFilter}
          onChange={(e) => setButirFilter(e.target.value)}
          className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
        >
          <option value="all">Semua Butir (1–14)</option>
          {BUTIR_INSTRUMEN_2024.map((b) => (
            <option key={b.id} value={b.id}>
              Butir {b.number} · {b.judulSingkat}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter jenis pembuktian"
          value={jenisFilter}
          onChange={(e) =>
            setJenisFilter(e.target.value as 'all' | JenisPembuktian)
          }
          className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
        >
          <option value="all">Semua Jenis Pembuktian</option>
          <option value="Telaah Dokumen">Telaah Dokumen</option>
          <option value="Observasi">Observasi</option>
          <option value="Wawancara">Wawancara</option>
          <option value="Rapor Pendidikan">Rapor Pendidikan</option>
        </select>

        <select
          aria-label="Filter status kelengkapan"
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as 'all' | StatusDokumen)
          }
          className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
        >
          <option value="all">Semua Status</option>
          <option value="Lengkap">Lengkap</option>
          <option value="Perlu Revisi">Perlu Revisi</option>
          <option value="Belum Ada">Belum Ada</option>
        </select>
      </div>

      {/* Tabel Dokumen */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {filteredDocs.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm font-medium text-slate-700">
              Belum ada dokumen bukti yang sesuai filter saat ini.
            </p>
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Dokumen Pertama</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-3">Dokumen & Catatan</th>
                  <th className="py-3 px-3 whitespace-nowrap">Butir</th>
                  <th className="py-3 px-3 whitespace-nowrap">Pembuktian</th>
                  <th className="py-3 px-3 whitespace-nowrap">Penanggung Jawab</th>
                  <th className="py-3 px-3 whitespace-nowrap">Status</th>
                  <th className="py-3 px-3 text-right whitespace-nowrap">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredDocs.map((dok) => {
                  const butirDef = BUTIR_INSTRUMEN_2024.find(
                    (b) => b.id === dok.butirId
                  );
                  return (
                    <tr
                      key={dok.id}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="py-3 px-3 max-w-[340px]">
                        <div className="font-semibold text-slate-900 leading-snug">
                          {dok.judul}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-1.5">
                          <span className="font-mono tabular-nums">
                            {dok.nomorArsip || '-'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {dok.tanggalDokumen || '-'}
                          </span>
                          {dok.catatan && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="truncate max-w-[200px]">
                                {dok.catatan}
                              </span>
                            </>
                          )}
                          {dok.tautan && (
                            <>
                              <span aria-hidden="true">·</span>
                              <a
                                href={dok.tautan}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                              >
                                <span>Tautan</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-3 font-mono tabular-nums text-xs font-semibold text-slate-700 whitespace-nowrap">
                        Butir {butirDef?.number ?? '-'}
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-700 whitespace-nowrap">
                        {dok.jenisPembuktian}
                      </td>
                      <td className="py-3 px-3 text-xs text-slate-700 max-w-[160px] truncate">
                        {dok.penanggungJawab}
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span
                          className={`text-xs font-semibold ${
                            dok.status === 'Lengkap'
                              ? 'text-emerald-700'
                              : dok.status === 'Perlu Revisi'
                                ? 'text-amber-700'
                                : 'text-red-700'
                          }`}
                        >
                          {dok.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditModal(dok)}
                            aria-label={`Ubah dokumen ${dok.judul}`}
                            className="p-2 text-slate-500 hover:text-blue-700 rounded-lg hover:bg-slate-100 transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteDokumen(dok.id)}
                            aria-label={`Hapus dokumen ${dok.judul}`}
                            className="p-2 text-slate-500 hover:text-red-700 rounded-lg hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Tambah/Edit Dokumen */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-dokumen-title"
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div className="bg-white border border-slate-200 rounded-xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <h2
                id="modal-dokumen-title"
                className="text-lg font-bold text-slate-900"
              >
                {editingId ? 'Ubah Dokumen Bukti' : 'Tambah Dokumen Bukti Baru'}
              </h2>
              <button
                type="button"
                aria-label="Tutup dialog dokumen"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 text-red-800 text-sm rounded-lg px-4 py-2.5"
                >
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="dokJudul"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Judul Dokumen / Artefak Bukti
                </label>
                <input
                  id="dokJudul"
                  type="text"
                  maxLength={180}
                  value={form.judul}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, judul: e.target.value }))
                  }
                  placeholder="Mis. Modul Ajar Berdiferensiasi Kelas IV Semester 1"
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="dokButir"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Butir Terkait
                  </label>
                  <select
                    id="dokButir"
                    value={form.butirId}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, butirId: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    {BUTIR_INSTRUMEN_2024.map((b) => (
                      <option key={b.id} value={b.id}>
                        Butir {b.number} · {b.judulSingkat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dokJenis"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Jenis Pembuktian
                  </label>
                  <select
                    id="dokJenis"
                    value={form.jenisPembuktian}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        jenisPembuktian: e.target.value as JenisPembuktian,
                      }))
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    <option value="Telaah Dokumen">Telaah Dokumen</option>
                    <option value="Observasi">Observasi</option>
                    <option value="Wawancara">Wawancara</option>
                    <option value="Rapor Pendidikan">Rapor Pendidikan</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="dokArsip"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Nomor Kode Arsip
                  </label>
                  <input
                    id="dokArsip"
                    type="text"
                    maxLength={80}
                    value={form.nomorArsip}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        nomorArsip: e.target.value,
                      }))
                    }
                    placeholder="Mis. AKR-K1-03/2026"
                    className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dokPj"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Penanggung Jawab
                  </label>
                  <input
                    id="dokPj"
                    type="text"
                    maxLength={100}
                    value={form.penanggungJawab}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        penanggungJawab: e.target.value,
                      }))
                    }
                    placeholder="Mis. Koordinator Kurikulum"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dokTanggal"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Tanggal Dokumen
                  </label>
                  <input
                    id="dokTanggal"
                    type="date"
                    value={form.tanggalDokumen}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        tanggalDokumen: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dokStatus"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Status Kelengkapan
                  </label>
                  <select
                    id="dokStatus"
                    value={form.status}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        status: e.target.value as StatusDokumen,
                      }))
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    <option value="Lengkap">Lengkap</option>
                    <option value="Perlu Revisi">Perlu Revisi</option>
                    <option value="Belum Ada">Belum Ada</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="dokTautan"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Tautan Google Drive / Arsip Digital (Opsional)
                </label>
                <input
                  id="dokTautan"
                  type="url"
                  maxLength={500}
                  value={form.tautan}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, tautan: e.target.value }))
                  }
                  placeholder="https://drive.google.com/..."
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <div>
                <label
                  htmlFor="dokCatatan"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Catatan Pemeriksaan
                </label>
                <textarea
                  id="dokCatatan"
                  rows={2}
                  maxLength={500}
                  value={form.catatan}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, catatan: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
                >
                  {editingId ? 'Simpan Perubahan' : 'Simpan Dokumen'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
