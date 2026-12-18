import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Save } from 'lucide-react';
import { PRASYARAT_WAJIB } from '../data/banPdm2024';
import type { SchoolProfile } from '../types/accreditation';
import { validateSchoolProfile } from '../utils/scoring';

interface ProfilPrasyaratViewProps {
  school: SchoolProfile;
  onSaveProfile: (updated: SchoolProfile) => Promise<void> | void;
  onTogglePrasyarat: (id: string) => Promise<void> | void;
  onSaveRapor: (updated: SchoolProfile) => Promise<void> | void;
}

export function ProfilPrasyaratView({
  school,
  onSaveProfile,
  onTogglePrasyarat,
  onSaveRapor,
}: ProfilPrasyaratViewProps) {
  const [profileForm, setProfileForm] = useState<SchoolProfile>(school);
  const [raporForm, setRaporForm] = useState({
    raporLiterasi: school.raporLiterasi,
    raporNumerasi: school.raporNumerasi,
    raporKarakter: school.raporKarakter,
    raporKualitasPembelajaran: school.raporKualitasPembelajaran,
    raporIklimKeamanan: school.raporIklimKeamanan,
    raporIklimKebinekaan: school.raporIklimKebinekaan,
  });
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSavedMsg, setProfileSavedMsg] = useState<string | null>(null);
  const [raporSavedMsg, setRaporSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    setProfileForm((prev) => ({
      ...school,
      // Keep current in-progress edits if user is typing, only sync prasyaratCompletedIds
      namaSekolah: prev.namaSekolah,
      npsn: prev.npsn,
      statusSekolah: prev.statusSekolah,
      alamat: prev.alamat,
      kecamatan: prev.kecamatan,
      kabupatenKota: prev.kabupatenKota,
      provinsi: prev.provinsi,
      kepalaSekolah: prev.kepalaSekolah,
      nipKepalaSekolah: prev.nipKepalaSekolah,
      ketuaTimAkreditasi: prev.ketuaTimAkreditasi,
      tahunPelajaran: prev.tahunPelajaran,
      targetAkreditasi: prev.targetAkreditasi,
      kurikulumBerlaku: prev.kurikulumBerlaku,
      jumlahRombel: prev.jumlahRombel,
      jumlahSiswa: prev.jumlahSiswa,
      jumlahGuru: prev.jumlahGuru,
      prasyaratCompletedIds: school.prasyaratCompletedIds,
    }));
  }, [school.prasyaratCompletedIds]);

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSavedMsg(null);
    const merged: SchoolProfile = {
      ...profileForm,
      ...raporForm,
      prasyaratCompletedIds: school.prasyaratCompletedIds,
    };
    const err = validateSchoolProfile(merged);
    if (err) {
      setProfileError(err);
      return;
    }
    setProfileError(null);
    await onSaveProfile(merged);
    setProfileSavedMsg('Profil satuan pendidikan berhasil disimpan.');
  };

  const handleRaporSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRaporSavedMsg(null);
    await onSaveRapor({
      ...school,
      ...raporForm,
    });
    setRaporSavedMsg('Data Rapor Pendidikan berhasil diperbarui.');
  };

  const completedSet = new Set(school.prasyaratCompletedIds);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Profil Satuan Pendidikan & Prasyarat Wajib
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Kelola identitas sekolah dasar sesuai Dapodik, verifikasi 6 prasyarat wajib BAN-PDM, serta input capaian Rapor Pendidikan.
        </p>
      </div>

      {/* Checklist 6 Prasyarat Wajib */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              1. Verifikasi 6 Prasyarat Wajib Akreditasi SD
            </h2>
            <p className="text-sm text-slate-600">
              Centang setiap prasyarat setelah dokumen resmi tervalidasi pada Dapodik dan arsip sekolah.
            </p>
          </div>
          <span className="text-sm font-bold font-mono tabular-nums text-blue-700 whitespace-nowrap">
            {completedSet.size} / {PRASYARAT_WAJIB.length} Terpenuhi
          </span>
        </div>

        <div className="divide-y divide-slate-100 border-t border-slate-100">
          {PRASYARAT_WAJIB.map((item) => {
            const checked = completedSet.has(item.id);
            return (
              <div
                key={item.id}
                className="py-4 flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => onTogglePrasyarat(item.id)}
                    aria-pressed={checked}
                    aria-label={`Tandai prasyarat ${item.judul}`}
                    className="mt-0.5 text-slate-400 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-700 rounded-full transition-colors"
                  >
                    {checked ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300" />
                    )}
                  </button>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-slate-700">
                        {item.kode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.dasarHukum}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.judul}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                      {item.deskripsi}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                    checked ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {checked ? 'Terpenuhi' : 'Belum Lengkap'}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Form Identitas Sekolah */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            2. Identitas Satuan Pendidikan (Dapodik & Sispena)
          </h2>
          <p className="text-sm text-slate-600">
            Data ini digunakan sebagai kepala laporan evaluasi diri dan berita acara visitasi sekolah.
          </p>
        </div>

        <form onSubmit={handleProfileSubmit} className="space-y-5">
          {profileError && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200 text-red-800 text-sm rounded-lg px-4 py-3"
            >
              {profileError}
            </div>
          )}
          {profileSavedMsg && (
            <div
              role="status"
              className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-lg px-4 py-3"
            >
              {profileSavedMsg}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label
                htmlFor="namaSekolah"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Nama Sekolah Dasar
              </label>
              <input
                id="namaSekolah"
                type="text"
                value={profileForm.namaSekolah}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, namaSekolah: e.target.value }))
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="npsn"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                NPSN (8 Digit)
              </label>
              <input
                id="npsn"
                type="text"
                maxLength={8}
                value={profileForm.npsn}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, npsn: e.target.value }))
                }
                className="w-full px-3.5 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="statusSekolah"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Status Satuan Pendidikan
              </label>
              <select
                id="statusSekolah"
                value={profileForm.statusSekolah}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    statusSekolah: e.target.value as SchoolProfile['statusSekolah'],
                  }))
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                <option value="Negeri">Negeri</option>
                <option value="Swasta">Swasta</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="kurikulumBerlaku"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Kurikulum Berlaku
              </label>
              <select
                id="kurikulumBerlaku"
                value={profileForm.kurikulumBerlaku}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    kurikulumBerlaku: e.target
                      .value as SchoolProfile['kurikulumBerlaku'],
                  }))
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                <option value="Kurikulum Nasional (Permendikbudristek 12/2024)">
                  Kurikulum Nasional (Permendikbudristek 12/2024)
                </option>
                <option value="Kurikulum Merdeka">Kurikulum Merdeka</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="targetAkreditasi"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Target Peringkat Akreditasi
              </label>
              <select
                id="targetAkreditasi"
                value={profileForm.targetAkreditasi}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    targetAkreditasi: e.target
                      .value as SchoolProfile['targetAkreditasi'],
                  }))
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                <option value="A">Peringkat A (Unggul · ≥ 91)</option>
                <option value="B">Peringkat B (Baik · 81–90)</option>
                <option value="C">Peringkat C (Cukup · 71–80)</option>
              </select>
            </div>

            <div className="md:col-span-2 lg:col-span-3">
              <label
                htmlFor="alamatSekolah"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Alamat Lengkap Sekolah
              </label>
              <input
                id="alamatSekolah"
                type="text"
                value={profileForm.alamat}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, alamat: e.target.value }))
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="kecamatan"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Kecamatan
              </label>
              <input
                id="kecamatan"
                type="text"
                value={profileForm.kecamatan}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, kecamatan: e.target.value }))
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="kabupatenKota"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Kabupaten / Kota
              </label>
              <input
                id="kabupatenKota"
                type="text"
                value={profileForm.kabupatenKota}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, kabupatenKota: e.target.value }))
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="provinsi"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Provinsi
              </label>
              <input
                id="provinsi"
                type="text"
                value={profileForm.provinsi}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, provinsi: e.target.value }))
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="kepalaSekolah"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Nama Kepala Sekolah
              </label>
              <input
                id="kepalaSekolah"
                type="text"
                value={profileForm.kepalaSekolah}
                onChange={(e) =>
                  setProfileForm((prev) => ({ ...prev, kepalaSekolah: e.target.value }))
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="nipKepalaSekolah"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                NIP Kepala Sekolah
              </label>
              <input
                id="nipKepalaSekolah"
                type="text"
                value={profileForm.nipKepalaSekolah}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    nipKepalaSekolah: e.target.value,
                  }))
                }
                className="w-full px-3.5 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="ketuaTimAkreditasi"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Ketua Tim Akreditasi Sekolah
              </label>
              <input
                id="ketuaTimAkreditasi"
                type="text"
                value={profileForm.ketuaTimAkreditasi}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    ketuaTimAkreditasi: e.target.value,
                  }))
                }
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div>
              <label
                htmlFor="tahunPelajaran"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Tahun Pelajaran
              </label>
              <input
                id="tahunPelajaran"
                type="text"
                value={profileForm.tahunPelajaran}
                onChange={(e) =>
                  setProfileForm((prev) => ({
                    ...prev,
                    tahunPelajaran: e.target.value,
                  }))
                }
                className="w-full px-3.5 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 md:col-span-2">
              <div>
                <label
                  htmlFor="jumlahRombel"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Rombel
                </label>
                <input
                  id="jumlahRombel"
                  type="number"
                  min={0}
                  max={200}
                  value={profileForm.jumlahRombel}
                  onChange={(e) =>
                    setProfileForm((prev) => ({
                      ...prev,
                      jumlahRombel: Number(e.target.value),
                    }))
                  }
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
              <div>
                <label
                  htmlFor="jumlahSiswa"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Jumlah Siswa
                </label>
                <input
                  id="jumlahSiswa"
                  type="number"
                  min={0}
                  max={5000}
                  value={profileForm.jumlahSiswa}
                  onChange={(e) =>
                    setProfileForm((prev) => ({
                      ...prev,
                      jumlahSiswa: Number(e.target.value),
                    }))
                  }
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
              <div>
                <label
                  htmlFor="jumlahGuru"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Guru & Tendik
                </label>
                <input
                  id="jumlahGuru"
                  type="number"
                  min={0}
                  max={500}
                  value={profileForm.jumlahGuru}
                  onChange={(e) =>
                    setProfileForm((prev) => ({
                      ...prev,
                      jumlahGuru: Number(e.target.value),
                    }))
                  }
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Profil Sekolah</span>
            </button>
          </div>
        </form>
      </section>

      {/* Form Capaian Rapor Pendidikan */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            3. Integrasi Capaian Rapor Pendidikan (ANBK SD)
          </h2>
          <p className="text-sm text-slate-600">
            Masukkan indeks capaian Rapor Pendidikan terbaru (skala 0–100) untuk menghitung kontribusi komponen hasil belajar pada simulasi akreditasi.
          </p>
        </div>

        <form onSubmit={handleRaporSubmit} className="space-y-5">
          {raporSavedMsg && (
            <div
              role="status"
              className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-lg px-4 py-3"
            >
              {raporSavedMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { key: 'raporLiterasi', label: 'A.1 Kemampuan Literasi' },
              { key: 'raporNumerasi', label: 'A.2 Kemampuan Numerasi' },
              { key: 'raporKarakter', label: 'A.3 Indeks Karakter' },
              { key: 'raporKualitasPembelajaran', label: 'D.1 Kualitas Pembelajaran' },
              { key: 'raporIklimKeamanan', label: 'D.4 Iklim Keamanan Sekolah' },
              { key: 'raporIklimKebinekaan', label: 'D.8 Iklim Kebinekaan' },
            ].map((field) => {
              const value = raporForm[field.key as keyof typeof raporForm];
              return (
                <div key={field.key}>
                  <label
                    htmlFor={field.key}
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.key}
                    type="number"
                    min={0}
                    max={100}
                    step={0.1}
                    value={value}
                    onChange={(e) =>
                      setRaporForm((prev) => ({
                        ...prev,
                        [field.key]: Math.min(
                          100,
                          Math.max(0, Number(e.target.value))
                        ),
                      }))
                    }
                    className="w-full px-3.5 py-2 text-sm font-mono tabular-nums bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-900 bg-slate-100 border border-slate-300 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Rapor Pendidikan</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
