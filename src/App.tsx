import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  Building2,
  ClipboardList,
  Cloud,
  FileCheck2,
  FolderOpen,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Printer,
  RefreshCw,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { DashboardView, type AppSection } from './components/DashboardView';
import { DokumenBuktiView } from './components/DokumenBuktiView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { InstrumenButirView } from './components/InstrumenButirView';
import { ProfilPrasyaratView } from './components/ProfilPrasyaratView';
import { VisitasiRtlView } from './components/VisitasiRtlView';
import {
  deleteCloudDokumen,
  deleteCloudRtl,
  deleteCloudVisitasi,
  initializeCloudWorkspace,
  loadCloudWorkspace,
  loadLocalWorkspace,
  saveCloudButirAssessment,
  saveCloudDokumen,
  saveCloudRtl,
  saveCloudVisitasi,
  saveLocalWorkspace,
  updateCloudPrasyarat,
  updateCloudRaporPendidikan,
  updateCloudSchoolProfile,
} from './services/accreditationStorage';
import {
  auth,
  signInWithGoogle,
  signOutAccount,
  testFirestoreConnection,
} from './services/firebase';
import type {
  AccreditationWorkspaceState,
  ButirAssessment,
  DokumenBukti,
  JadwalVisitasi,
  RencanaTindakLanjut,
  SchoolProfile,
} from './types/accreditation';
import { calculateAccreditationResult } from './utils/scoring';

const NAV_ITEMS: Array<{
  id: AppSection;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'ringkasan', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'profil', label: 'Profil & Prasyarat', icon: Building2 },
  { id: 'instrumen', label: 'Instrumen 14 Butir', icon: FileCheck2 },
  { id: 'dokumen', label: 'Bank Bukti', icon: FolderOpen },
  { id: 'visitasi', label: 'Simulasi & Visitasi', icon: ClipboardList },
];

function AccreditationApp() {
  const [section, setSection] = useState<AppSection>('ringkasan');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [state, setState] = useState<AccreditationWorkspaceState>(() =>
    loadLocalWorkspace()
  );
  const [focusedButirId, setFocusedButirId] = useState<string | null>(null);
  const [preselectedBuktiButirId, setPreselectedBuktiButirId] = useState<
    string | null
  >(null);

  // Firebase Auth & Cloud Sync states
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [cloudSynced, setCloudSynced] = useState(false);
  const [cloudBusy, setCloudBusy] = useState(false);
  const [cloudNotice, setCloudNotice] = useState<string | null>(null);

  useEffect(() => {
    testFirestoreConnection();
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        setCloudBusy(true);
        try {
          const cloudData = await loadCloudWorkspace(currentUser.uid);
          if (cloudData) {
            setState(cloudData);
            saveLocalWorkspace(cloudData);
            setCloudSynced(true);
            setCloudNotice(
              `Data tersinkronisasi dengan akun ${currentUser.email}.`
            );
          } else {
            setCloudSynced(false);
            setCloudNotice(
              'Akun terhubung. Klik "Simpan ke Cloud" untuk mencadangkan data sekolah.'
            );
          }
        } catch (err) {
          console.error('Gagal memuat workspace cloud:', err);
        } finally {
          setCloudBusy(false);
        }
      } else {
        setCloudSynced(false);
        setCloudNotice(null);
      }
    });
    return unsub;
  }, []);

  const result = useMemo(
    () =>
      calculateAccreditationResult(
        state.school,
        state.assessments,
        state.dokumenList,
        state.rtlList,
        state.visitasiList
      ),
    [state]
  );

  const updateStateAndPersistLocal = useCallback(
    (
      updater: (prev: AccreditationWorkspaceState) => AccreditationWorkspaceState
    ) => {
      setState((prev) => {
        const next = updater(prev);
        saveLocalWorkspace(next);
        return next;
      });
    },
    []
  );

  const ensureCloudDocIfSignedIn = useCallback(
    async (currentState: AccreditationWorkspaceState): Promise<boolean> => {
      if (!user || !authReady) return false;
      if (!cloudSynced) {
        await initializeCloudWorkspace(user.uid, currentState);
        setCloudSynced(true);
        return true;
      }
      return true;
    },
    [user, authReady, cloudSynced]
  );

  const handleManualSyncToCloud = async () => {
    if (!user) return;
    setCloudBusy(true);
    try {
      await initializeCloudWorkspace(user.uid, state);
      setCloudSynced(true);
      setCloudNotice(`Seluruh data berhasil dicadangkan ke Cloud (${user.email}).`);
    } finally {
      setCloudBusy(false);
    }
  };

  const handleSaveProfile = async (updatedSchool: SchoolProfile) => {
    const nextState: AccreditationWorkspaceState = {
      ...state,
      school: updatedSchool,
    };
    updateStateAndPersistLocal(() => nextState);
    if (user && cloudSynced) {
      await updateCloudSchoolProfile(user.uid, updatedSchool);
    } else if (user) {
      await ensureCloudDocIfSignedIn(nextState);
    }
  };

  const handleTogglePrasyarat = async (id: string) => {
    const currentIds = state.school.prasyaratCompletedIds;
    const exists = currentIds.includes(id);
    const nextIds = exists
      ? currentIds.filter((item) => item !== id)
      : [...currentIds, id];
    const nextSchool = { ...state.school, prasyaratCompletedIds: nextIds };
    const nextState = { ...state, school: nextSchool };
    updateStateAndPersistLocal(() => nextState);
    if (user && cloudSynced) {
      await updateCloudPrasyarat(user.uid, nextIds);
    } else if (user) {
      await ensureCloudDocIfSignedIn(nextState);
    }
  };

  const handleSaveRapor = async (updatedSchool: SchoolProfile) => {
    const nextState: AccreditationWorkspaceState = {
      ...state,
      school: updatedSchool,
    };
    updateStateAndPersistLocal(() => nextState);
    if (user && cloudSynced) {
      await updateCloudRaporPendidikan(user.uid, updatedSchool);
    } else if (user) {
      await ensureCloudDocIfSignedIn(nextState);
    }
  };

  const handleSaveButir = async (updated: ButirAssessment) => {
    const nextState: AccreditationWorkspaceState = {
      ...state,
      assessments: {
        ...state.assessments,
        [updated.id]: updated,
      },
    };
    updateStateAndPersistLocal(() => nextState);
    if (user && cloudSynced) {
      await saveCloudButirAssessment(user.uid, updated);
    } else if (user) {
      await ensureCloudDocIfSignedIn(nextState);
    }
  };

  const handleSaveDokumen = async (dok: DokumenBukti, isNew: boolean) => {
    const nextDocs = isNew
      ? [dok, ...state.dokumenList]
      : state.dokumenList.map((d) => (d.id === dok.id ? dok : d));
    const nextState = { ...state, dokumenList: nextDocs };
    updateStateAndPersistLocal(() => nextState);
    if (user && cloudSynced) {
      await saveCloudDokumen(user.uid, dok, isNew);
    } else if (user) {
      await ensureCloudDocIfSignedIn(nextState);
    }
  };

  const handleDeleteDokumen = async (dokId: string) => {
    const nextDocs = state.dokumenList.filter((d) => d.id !== dokId);
    updateStateAndPersistLocal((prev) => ({ ...prev, dokumenList: nextDocs }));
    if (user && cloudSynced) {
      await deleteCloudDokumen(user.uid, dokId);
    }
  };

  const handleSaveRtl = async (rtl: RencanaTindakLanjut, isNew: boolean) => {
    const nextList = isNew
      ? [rtl, ...state.rtlList]
      : state.rtlList.map((r) => (r.id === rtl.id ? rtl : r));
    const nextState = { ...state, rtlList: nextList };
    updateStateAndPersistLocal(() => nextState);
    if (user && cloudSynced) {
      await saveCloudRtl(user.uid, rtl, isNew);
    } else if (user) {
      await ensureCloudDocIfSignedIn(nextState);
    }
  };

  const handleDeleteRtl = async (rtlId: string) => {
    const nextList = state.rtlList.filter((r) => r.id !== rtlId);
    updateStateAndPersistLocal((prev) => ({ ...prev, rtlList: nextList }));
    if (user && cloudSynced) {
      await deleteCloudRtl(user.uid, rtlId);
    }
  };

  const handleSaveVisitasi = async (vis: JadwalVisitasi, isNew: boolean) => {
    const nextList = isNew
      ? [...state.visitasiList, vis]
      : state.visitasiList.map((v) => (v.id === vis.id ? vis : v));
    const nextState = { ...state, visitasiList: nextList };
    updateStateAndPersistLocal(() => nextState);
    if (user && cloudSynced) {
      await saveCloudVisitasi(user.uid, vis, isNew);
    } else if (user) {
      await ensureCloudDocIfSignedIn(nextState);
    }
  };

  const handleDeleteVisitasi = async (visId: string) => {
    const nextList = state.visitasiList.filter((v) => v.id !== visId);
    updateStateAndPersistLocal((prev) => ({ ...prev, visitasiList: nextList }));
    if (user && cloudSynced) {
      await deleteCloudVisitasi(user.uid, visId);
    }
  };

  const handleNavigate = (
    target: AppSection,
    options?: { butirId?: string }
  ) => {
    if (options?.butirId) {
      setFocusedButirId(options.butirId);
    }
    setSection(target);
    setMobileMenuOpen(false);
  };

  const handleAddBuktiForButir = (butirId: string) => {
    setPreselectedBuktiButirId(butirId);
    setSection('dokumen');
  };

  const activeNavLabel =
    NAV_ITEMS.find((item) => item.id === section)?.label ?? 'Ringkasan';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-white border-r border-slate-200 no-print">
        <div className="px-6 py-5 border-b border-slate-200 flex items-center gap-3">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="8" fill="#1D4ED8" />
            <path
              d="M9 11.5L16 8L23 11.5V17.5C23 21.5 19.9 24.4 16 25.5C12.1 24.4 9 21.5 9 17.5V11.5Z"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M13 16.5L15.2 18.7L19.5 14"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-display font-bold text-base tracking-tight text-slate-900 whitespace-nowrap">
            SIAP-SD
          </span>
        </div>

        <nav aria-label="Menu utama administrasi akreditasi" className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-blue-50 text-blue-800 font-semibold'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Ringkasan Skor & Sinkronisasi Cloud di Sidebar */}
        <div className="p-4 border-t border-slate-200 space-y-3">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-1">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Predikat Estimasi</span>
              <span className="font-mono font-bold text-slate-900 tabular-nums">
                {result.nilaiAkhir.toFixed(1)}
              </span>
            </div>
            <p className="text-sm font-bold text-slate-900">
              Peringkat {result.predikat} · {result.butirSiapSispena}/14 Butir
            </p>
          </div>

          {user ? (
            <div className="space-y-2">
              <div className="text-xs text-slate-600 truncate">
                Masuk sebagai{' '}
                <span className="font-semibold text-slate-900">
                  {user.email}
                </span>
              </div>
              {!cloudSynced && (
                <button
                  type="button"
                  disabled={cloudBusy}
                  onClick={handleManualSyncToCloud}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-60"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Simpan ke Cloud</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => signOutAccount()}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar Akun</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => signInWithGoogle()}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sinkronkan dengan Google</span>
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar Contract: 3 zones */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 no-print">
          {/* Zone 1: Mobile menu + Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Buka menu navigasi"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="font-display font-bold text-slate-900 whitespace-nowrap lg:hidden">
                SIAP-SD
              </span>
              <span className="text-slate-300 lg:hidden" aria-hidden="true">
                /
              </span>
              <span className="text-slate-500 hidden sm:inline whitespace-nowrap">
                Akreditasi SD 2024
              </span>
              <span
                className="text-slate-300 hidden sm:inline"
                aria-hidden="true"
              >
                /
              </span>
              <span className="font-semibold text-slate-900 truncate">
                {activeNavLabel}
              </span>
            </div>
          </div>

          {/* Zone 2: School & Sync Status text */}
          <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap shrink-0">
            <span>{state.school.namaSekolah}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {user && cloudSynced ? (
                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                  <Cloud className="w-3.5 h-3.5" />
                  Cloud Aktif
                </span>
              ) : (
                'Penyimpanan Lokal'
              )}
            </span>
          </div>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak Rekap</span>
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="fixed inset-0 z-50 lg:hidden bg-slate-900/50 flex"
          >
            <div className="w-72 bg-white h-full flex flex-col p-4 justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between px-2 py-1 border-b border-slate-200 pb-3">
                  <span className="font-display font-bold text-base text-slate-900">
                    SIAP-SD · BAN-PDM
                  </span>
                  <button
                    type="button"
                    aria-label="Tutup menu navigasi"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <nav className="space-y-1">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = section === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNavigate(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg ${
                          active
                            ? 'bg-blue-50 text-blue-800 font-semibold'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
              <div className="pt-4 border-t border-slate-200">
                {user ? (
                  <button
                    type="button"
                    onClick={() => signOutAccount()}
                    className="w-full px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg"
                  >
                    Keluar ({user.email})
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => signInWithGoogle()}
                    className="w-full px-3 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg"
                  >
                    Sinkronkan dengan Google
                  </button>
                )}
              </div>
            </div>
            <div
              className="flex-1"
              onClick={() => setMobileMenuOpen(false)}
            />
          </div>
        )}

        {/* Main Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {cloudNotice && (
            <div className="mb-6 bg-blue-50 border border-blue-200 text-blue-900 text-xs rounded-lg px-4 py-2.5 flex items-center justify-between gap-4 no-print">
              <span>{cloudNotice}</span>
              <button
                type="button"
                onClick={() => setCloudNotice(null)}
                aria-label="Tutup pemberitahuan sinkronisasi"
                className="text-blue-700 hover:text-blue-900 font-semibold"
              >
                Tutup
              </button>
            </div>
          )}

          {section === 'ringkasan' && (
            <DashboardView
              state={state}
              result={result}
              onNavigate={handleNavigate}
            />
          )}

          {section === 'profil' && (
            <ProfilPrasyaratView
              school={state.school}
              onSaveProfile={handleSaveProfile}
              onTogglePrasyarat={handleTogglePrasyarat}
              onSaveRapor={handleSaveRapor}
            />
          )}

          {section === 'instrumen' && (
            <InstrumenButirView
              assessments={state.assessments}
              dokumenList={state.dokumenList}
              initialButirId={focusedButirId}
              onSaveButir={handleSaveButir}
              onAddBuktiForButir={handleAddBuktiForButir}
            />
          )}

          {section === 'dokumen' && (
            <DokumenBuktiView
              dokumenList={state.dokumenList}
              preselectedButirId={preselectedBuktiButirId}
              onClearPreselectedButir={() => setPreselectedBuktiButirId(null)}
              onSaveDokumen={handleSaveDokumen}
              onDeleteDokumen={handleDeleteDokumen}
            />
          )}

          {section === 'visitasi' && (
            <VisitasiRtlView
              state={state}
              result={result}
              onSaveRtl={handleSaveRtl}
              onDeleteRtl={handleDeleteRtl}
              onSaveVisitasi={handleSaveVisitasi}
              onDeleteVisitasi={handleDeleteVisitasi}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AccreditationApp />
    </ErrorBoundary>
  );
}
