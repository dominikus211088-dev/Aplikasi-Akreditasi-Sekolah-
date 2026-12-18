import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { createInitialWorkspaceState } from '../data/banPdm2024';
import type {
  AccreditationWorkspaceState,
  ButirAssessment,
  DokumenBukti,
  JadwalVisitasi,
  RencanaTindakLanjut,
  SchoolProfile,
} from '../types/accreditation';
import { db, handleFirestoreError, OperationType } from './firebase';

const LOCAL_STORAGE_KEY = 'siap_sd_akreditasi_workspace_v1';

export function loadLocalWorkspace(): AccreditationWorkspaceState {
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      const seed = createInitialWorkspaceState();
      saveLocalWorkspace(seed);
      return seed;
    }
    const parsed = JSON.parse(raw) as Partial<AccreditationWorkspaceState>;
    const seed = createInitialWorkspaceState();
    return {
      school: { ...seed.school, ...(parsed.school ?? {}) },
      assessments: { ...seed.assessments, ...(parsed.assessments ?? {}) },
      dokumenList: Array.isArray(parsed.dokumenList)
        ? parsed.dokumenList
        : seed.dokumenList,
      rtlList: Array.isArray(parsed.rtlList) ? parsed.rtlList : seed.rtlList,
      visitasiList: Array.isArray(parsed.visitasiList)
        ? parsed.visitasiList
        : seed.visitasiList,
    };
  } catch {
    return createInitialWorkspaceState();
  }
}

export function saveLocalWorkspace(state: AccreditationWorkspaceState): void {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Gagal menyimpan data lokal:', err);
  }
}

export function resetLocalWorkspace(): AccreditationWorkspaceState {
  const fresh = createInitialWorkspaceState();
  saveLocalWorkspace(fresh);
  return fresh;
}

// --- Cloud Firestore Persistence ---
function sanitizeSchoolPayload(uid: string, school: SchoolProfile) {
  return {
    ownerId: uid,
    namaSekolah: school.namaSekolah.trim().slice(0, 140),
    npsn: school.npsn.trim().slice(0, 8),
    statusSekolah: school.statusSekolah,
    alamat: school.alamat.trim().slice(0, 240),
    kecamatan: school.kecamatan.trim().slice(0, 100),
    kabupatenKota: school.kabupatenKota.trim().slice(0, 100),
    provinsi: school.provinsi.trim().slice(0, 100),
    kepalaSekolah: school.kepalaSekolah.trim().slice(0, 120),
    nipKepalaSekolah: school.nipKepalaSekolah.trim().slice(0, 30),
    ketuaTimAkreditasi: school.ketuaTimAkreditasi.trim().slice(0, 120),
    tahunPelajaran: school.tahunPelajaran.trim().slice(0, 20),
    targetAkreditasi: school.targetAkreditasi,
    kurikulumBerlaku: school.kurikulumBerlaku,
    jumlahRombel: Number(school.jumlahRombel) || 0,
    jumlahSiswa: Number(school.jumlahSiswa) || 0,
    jumlahGuru: Number(school.jumlahGuru) || 0,
    prasyaratCompletedIds: school.prasyaratCompletedIds.slice(0, 10),
    raporLiterasi: Number(school.raporLiterasi) || 0,
    raporNumerasi: Number(school.raporNumerasi) || 0,
    raporKarakter: Number(school.raporKarakter) || 0,
    raporIklimKeamanan: Number(school.raporIklimKeamanan) || 0,
    raporIklimKebinekaan: Number(school.raporIklimKebinekaan) || 0,
    raporKualitasPembelajaran: Number(school.raporKualitasPembelajaran) || 0,
  };
}

export async function loadCloudWorkspace(
  uid: string
): Promise<AccreditationWorkspaceState | null> {
  const schoolPath = `schools/${uid}`;
  let schoolSnap;
  try {
    schoolSnap = await getDoc(doc(db, 'schools', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, schoolPath);
  }

  if (!schoolSnap.exists()) {
    return null;
  }

  const schoolData = schoolSnap.data() as Record<string, unknown>;
  const seed = createInitialWorkspaceState();

  const school: SchoolProfile = {
    namaSekolah: String(schoolData.namaSekolah ?? seed.school.namaSekolah),
    npsn: String(schoolData.npsn ?? seed.school.npsn),
    statusSekolah:
      schoolData.statusSekolah === 'Swasta' ? 'Swasta' : 'Negeri',
    alamat: String(schoolData.alamat ?? seed.school.alamat),
    kecamatan: String(schoolData.kecamatan ?? seed.school.kecamatan),
    kabupatenKota: String(schoolData.kabupatenKota ?? seed.school.kabupatenKota),
    provinsi: String(schoolData.provinsi ?? seed.school.provinsi),
    kepalaSekolah: String(schoolData.kepalaSekolah ?? seed.school.kepalaSekolah),
    nipKepalaSekolah: String(schoolData.nipKepalaSekolah ?? ''),
    ketuaTimAkreditasi: String(schoolData.ketuaTimAkreditasi ?? ''),
    tahunPelajaran: String(
      schoolData.tahunPelajaran ?? seed.school.tahunPelajaran
    ),
    targetAkreditasi:
      schoolData.targetAkreditasi === 'B' || schoolData.targetAkreditasi === 'C'
        ? schoolData.targetAkreditasi
        : 'A',
    kurikulumBerlaku:
      schoolData.kurikulumBerlaku === 'Kurikulum Merdeka'
        ? 'Kurikulum Merdeka'
        : 'Kurikulum Nasional (Permendikbudristek 12/2024)',
    jumlahRombel: Number(schoolData.jumlahRombel ?? 0),
    jumlahSiswa: Number(schoolData.jumlahSiswa ?? 0),
    jumlahGuru: Number(schoolData.jumlahGuru ?? 0),
    prasyaratCompletedIds: Array.isArray(schoolData.prasyaratCompletedIds)
      ? (schoolData.prasyaratCompletedIds as string[])
      : [],
    raporLiterasi: Number(schoolData.raporLiterasi ?? 0),
    raporNumerasi: Number(schoolData.raporNumerasi ?? 0),
    raporKarakter: Number(schoolData.raporKarakter ?? 0),
    raporIklimKeamanan: Number(schoolData.raporIklimKeamanan ?? 0),
    raporIklimKebinekaan: Number(schoolData.raporIklimKebinekaan ?? 0),
    raporKualitasPembelajaran: Number(
      schoolData.raporKualitasPembelajaran ?? 0
    ),
  };

  const assessments: Record<string, ButirAssessment> = { ...seed.assessments };
  const butirPath = `schools/${uid}/butirAssessments`;
  try {
    const q = query(
      collection(db, butirPath),
      where('ownerId', '==', uid),
      limit(30)
    );
    const snap = await getDocs(q);
    snap.forEach((docItem) => {
      const d = docItem.data();
      assessments[docItem.id] = {
        id: docItem.id,
        butirNumber: Number(d.butirNumber),
        skor: (Number(d.skor) as 1 | 2 | 3 | 4) || 1,
        deskripsiKinerja: String(d.deskripsiKinerja ?? ''),
        checkedIndikatorIds: Array.isArray(d.checkedIndikatorIds)
          ? (d.checkedIndikatorIds as string[])
          : [],
        catatanPersiapan: String(d.catatanPersiapan ?? ''),
        status: d.status ?? 'Draf',
        updatedAtIso: new Date().toISOString(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, butirPath);
  }

  const dokumenList: DokumenBukti[] = [];
  const dokPath = `schools/${uid}/dokumenBukti`;
  try {
    const q = query(
      collection(db, dokPath),
      where('ownerId', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    snap.forEach((docItem) => {
      const d = docItem.data();
      dokumenList.push({
        id: docItem.id,
        judul: String(d.judul ?? ''),
        butirId: String(d.butirId ?? 'butir-1'),
        jenisPembuktian: d.jenisPembuktian ?? 'Telaah Dokumen',
        nomorArsip: String(d.nomorArsip ?? ''),
        tautan: String(d.tautan ?? ''),
        penanggungJawab: String(d.penanggungJawab ?? ''),
        tanggalDokumen: String(d.tanggalDokumen ?? ''),
        status: d.status ?? 'Lengkap',
        catatan: String(d.catatan ?? ''),
      });
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, dokPath);
  }

  const rtlList: RencanaTindakLanjut[] = [];
  const rtlPath = `schools/${uid}/rencanaTindakLanjut`;
  try {
    const q = query(
      collection(db, rtlPath),
      where('ownerId', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    snap.forEach((docItem) => {
      const d = docItem.data();
      rtlList.push({
        id: docItem.id,
        judul: String(d.judul ?? ''),
        butirId: String(d.butirId ?? 'butir-1'),
        prioritas: d.prioritas ?? 'Sedang',
        penanggungJawab: String(d.penanggungJawab ?? ''),
        tenggat: String(d.tenggat ?? ''),
        status: d.status ?? 'Terjadwal',
        catatan: String(d.catatan ?? ''),
      });
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, rtlPath);
  }

  const visitasiList: JadwalVisitasi[] = [];
  const visPath = `schools/${uid}/jadwalVisitasi`;
  try {
    const q = query(
      collection(db, visPath),
      where('ownerId', '==', uid),
      limit(50)
    );
    const snap = await getDocs(q);
    snap.forEach((docItem) => {
      const d = docItem.data();
      visitasiList.push({
        id: docItem.id,
        hari: d.hari === 'Hari 2' ? 'Hari 2' : 'Hari 1',
        waktu: String(d.waktu ?? ''),
        kegiatan: String(d.kegiatan ?? ''),
        metode: d.metode ?? 'Observasi',
        narasumber: String(d.narasumber ?? ''),
        lokasi: String(d.lokasi ?? ''),
        siap: Boolean(d.siap),
      });
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, visPath);
  }

  return {
    school,
    assessments,
    dokumenList,
    rtlList,
    visitasiList,
  };
}

export async function initializeCloudWorkspace(
  uid: string,
  state: AccreditationWorkspaceState
): Promise<void> {
  const batch = writeBatch(db);
  const schoolRef = doc(db, 'schools', uid);
  batch.set(schoolRef, {
    ...sanitizeSchoolPayload(uid, state.school),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  for (const [id, item] of Object.entries(state.assessments)) {
    const ref = doc(db, `schools/${uid}/butirAssessments`, id);
    batch.set(ref, {
      ownerId: uid,
      butirNumber: item.butirNumber,
      skor: item.skor,
      deskripsiKinerja: item.deskripsiKinerja.slice(0, 4000),
      checkedIndikatorIds: item.checkedIndikatorIds.slice(0, 10),
      catatanPersiapan: item.catatanPersiapan.slice(0, 1000),
      status: item.status,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  for (const dok of state.dokumenList.slice(0, 20)) {
    const ref = doc(db, `schools/${uid}/dokumenBukti`, dok.id);
    batch.set(ref, {
      ownerId: uid,
      judul: dok.judul.slice(0, 180),
      butirId: dok.butirId.slice(0, 64),
      jenisPembuktian: dok.jenisPembuktian,
      nomorArsip: dok.nomorArsip.slice(0, 80),
      tautan: dok.tautan.slice(0, 500),
      penanggungJawab: dok.penanggungJawab.slice(0, 100),
      tanggalDokumen: dok.tanggalDokumen.slice(0, 20),
      status: dok.status,
      catatan: dok.catatan.slice(0, 500),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  for (const rtl of state.rtlList.slice(0, 20)) {
    const ref = doc(db, `schools/${uid}/rencanaTindakLanjut`, rtl.id);
    batch.set(ref, {
      ownerId: uid,
      judul: rtl.judul.slice(0, 180),
      butirId: rtl.butirId.slice(0, 64),
      prioritas: rtl.prioritas,
      penanggungJawab: rtl.penanggungJawab.slice(0, 100),
      tenggat: rtl.tenggat.slice(0, 20),
      status: rtl.status,
      catatan: rtl.catatan.slice(0, 500),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  for (const vis of state.visitasiList.slice(0, 20)) {
    const ref = doc(db, `schools/${uid}/jadwalVisitasi`, vis.id);
    batch.set(ref, {
      ownerId: uid,
      hari: vis.hari,
      waktu: vis.waktu.slice(0, 40),
      kegiatan: vis.kegiatan.slice(0, 180),
      metode: vis.metode,
      narasumber: vis.narasumber.slice(0, 140),
      lokasi: vis.lokasi.slice(0, 100),
      siap: vis.siap,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `schools/${uid}`);
  }
}

export async function updateCloudSchoolProfile(
  uid: string,
  school: SchoolProfile
): Promise<void> {
  const path = `schools/${uid}`;
  try {
    await updateDoc(doc(db, 'schools', uid), {
      namaSekolah: school.namaSekolah.trim().slice(0, 140),
      npsn: school.npsn.trim().slice(0, 8),
      statusSekolah: school.statusSekolah,
      alamat: school.alamat.trim().slice(0, 240),
      kecamatan: school.kecamatan.trim().slice(0, 100),
      kabupatenKota: school.kabupatenKota.trim().slice(0, 100),
      provinsi: school.provinsi.trim().slice(0, 100),
      kepalaSekolah: school.kepalaSekolah.trim().slice(0, 120),
      nipKepalaSekolah: school.nipKepalaSekolah.trim().slice(0, 30),
      ketuaTimAkreditasi: school.ketuaTimAkreditasi.trim().slice(0, 120),
      tahunPelajaran: school.tahunPelajaran.trim().slice(0, 20),
      targetAkreditasi: school.targetAkreditasi,
      kurikulumBerlaku: school.kurikulumBerlaku,
      jumlahRombel: Number(school.jumlahRombel) || 0,
      jumlahSiswa: Number(school.jumlahSiswa) || 0,
      jumlahGuru: Number(school.jumlahGuru) || 0,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateCloudPrasyarat(
  uid: string,
  prasyaratCompletedIds: string[]
): Promise<void> {
  const path = `schools/${uid}`;
  try {
    await updateDoc(doc(db, 'schools', uid), {
      prasyaratCompletedIds: prasyaratCompletedIds.slice(0, 10),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateCloudRaporPendidikan(
  uid: string,
  school: SchoolProfile
): Promise<void> {
  const path = `schools/${uid}`;
  try {
    await updateDoc(doc(db, 'schools', uid), {
      raporLiterasi: Number(school.raporLiterasi) || 0,
      raporNumerasi: Number(school.raporNumerasi) || 0,
      raporKarakter: Number(school.raporKarakter) || 0,
      raporIklimKeamanan: Number(school.raporIklimKeamanan) || 0,
      raporIklimKebinekaan: Number(school.raporIklimKebinekaan) || 0,
      raporKualitasPembelajaran: Number(school.raporKualitasPembelajaran) || 0,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveCloudButirAssessment(
  uid: string,
  item: ButirAssessment
): Promise<void> {
  const path = `schools/${uid}/butirAssessments/${item.id}`;
  const ref = doc(db, `schools/${uid}/butirAssessments`, item.id);
  try {
    const existingSnap = await getDoc(ref);
    if (existingSnap.exists()) {
      await updateDoc(ref, {
        skor: item.skor,
        deskripsiKinerja: item.deskripsiKinerja.slice(0, 4000),
        checkedIndikatorIds: item.checkedIndikatorIds.slice(0, 10),
        catatanPersiapan: item.catatanPersiapan.slice(0, 1000),
        status: item.status,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        butirNumber: item.butirNumber,
        skor: item.skor,
        deskripsiKinerja: item.deskripsiKinerja.slice(0, 4000),
        checkedIndikatorIds: item.checkedIndikatorIds.slice(0, 10),
        catatanPersiapan: item.catatanPersiapan.slice(0, 1000),
        status: item.status,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveCloudDokumen(
  uid: string,
  dok: DokumenBukti,
  isNew: boolean
): Promise<void> {
  const path = `schools/${uid}/dokumenBukti/${dok.id}`;
  const ref = doc(db, `schools/${uid}/dokumenBukti`, dok.id);
  try {
    if (isNew) {
      await setDoc(ref, {
        ownerId: uid,
        judul: dok.judul.trim().slice(0, 180),
        butirId: dok.butirId.slice(0, 64),
        jenisPembuktian: dok.jenisPembuktian,
        nomorArsip: dok.nomorArsip.trim().slice(0, 80),
        tautan: dok.tautan.trim().slice(0, 500),
        penanggungJawab: dok.penanggungJawab.trim().slice(0, 100),
        tanggalDokumen: dok.tanggalDokumen.slice(0, 20),
        status: dok.status,
        catatan: dok.catatan.trim().slice(0, 500),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        judul: dok.judul.trim().slice(0, 180),
        butirId: dok.butirId.slice(0, 64),
        jenisPembuktian: dok.jenisPembuktian,
        nomorArsip: dok.nomorArsip.trim().slice(0, 80),
        tautan: dok.tautan.trim().slice(0, 500),
        penanggungJawab: dok.penanggungJawab.trim().slice(0, 100),
        tanggalDokumen: dok.tanggalDokumen.slice(0, 20),
        status: dok.status,
        catatan: dok.catatan.trim().slice(0, 500),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCloudDokumen(
  uid: string,
  dokId: string
): Promise<void> {
  const path = `schools/${uid}/dokumenBukti/${dokId}`;
  try {
    await deleteDoc(doc(db, `schools/${uid}/dokumenBukti`, dokId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveCloudRtl(
  uid: string,
  rtl: RencanaTindakLanjut,
  isNew: boolean
): Promise<void> {
  const path = `schools/${uid}/rencanaTindakLanjut/${rtl.id}`;
  const ref = doc(db, `schools/${uid}/rencanaTindakLanjut`, rtl.id);
  try {
    if (isNew) {
      await setDoc(ref, {
        ownerId: uid,
        judul: rtl.judul.trim().slice(0, 180),
        butirId: rtl.butirId.slice(0, 64),
        prioritas: rtl.prioritas,
        penanggungJawab: rtl.penanggungJawab.trim().slice(0, 100),
        tenggat: rtl.tenggat.slice(0, 20),
        status: rtl.status,
        catatan: rtl.catatan.trim().slice(0, 500),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        judul: rtl.judul.trim().slice(0, 180),
        butirId: rtl.butirId.slice(0, 64),
        prioritas: rtl.prioritas,
        penanggungJawab: rtl.penanggungJawab.trim().slice(0, 100),
        tenggat: rtl.tenggat.slice(0, 20),
        status: rtl.status,
        catatan: rtl.catatan.trim().slice(0, 500),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCloudRtl(
  uid: string,
  rtlId: string
): Promise<void> {
  const path = `schools/${uid}/rencanaTindakLanjut/${rtlId}`;
  try {
    await deleteDoc(doc(db, `schools/${uid}/rencanaTindakLanjut`, rtlId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveCloudVisitasi(
  uid: string,
  vis: JadwalVisitasi,
  isNew: boolean
): Promise<void> {
  const path = `schools/${uid}/jadwalVisitasi/${vis.id}`;
  const ref = doc(db, `schools/${uid}/jadwalVisitasi`, vis.id);
  try {
    if (isNew) {
      await setDoc(ref, {
        ownerId: uid,
        hari: vis.hari,
        waktu: vis.waktu.trim().slice(0, 40),
        kegiatan: vis.kegiatan.trim().slice(0, 180),
        metode: vis.metode,
        narasumber: vis.narasumber.trim().slice(0, 140),
        lokasi: vis.lokasi.trim().slice(0, 100),
        siap: vis.siap,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        hari: vis.hari,
        waktu: vis.waktu.trim().slice(0, 40),
        kegiatan: vis.kegiatan.trim().slice(0, 180),
        metode: vis.metode,
        narasumber: vis.narasumber.trim().slice(0, 140),
        lokasi: vis.lokasi.trim().slice(0, 100),
        siap: vis.siap,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteCloudVisitasi(
  uid: string,
  visId: string
): Promise<void> {
  const path = `schools/${uid}/jadwalVisitasi/${visId}`;
  try {
    await deleteDoc(doc(db, `schools/${uid}/jadwalVisitasi`, visId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
