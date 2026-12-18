import test from 'node:test';
import assert from 'node:assert/strict';
import { createInitialWorkspaceState } from '../data/banPdm2024';
import {
  calculateAccreditationResult,
  determinePredikat,
  validateDokumenInput,
  validateSchoolProfile,
} from './scoring';

test('determinePredikat enforces official BAN-PDM 2024 thresholds', () => {
  assert.equal(determinePredikat(91).predikat, 'A');
  assert.equal(determinePredikat(100).predikat, 'A');
  assert.equal(determinePredikat(90.9).predikat, 'B');
  assert.equal(determinePredikat(81).predikat, 'B');
  assert.equal(determinePredikat(80.9).predikat, 'C');
  assert.equal(determinePredikat(71).predikat, 'C');
  assert.equal(determinePredikat(70.9).predikat, 'TT');
});

test('calculateAccreditationResult computes weighted final score and counts accurately', () => {
  const seed = createInitialWorkspaceState();
  const result = calculateAccreditationResult(
    seed.school,
    seed.assessments,
    seed.dokumenList,
    seed.rtlList,
    seed.visitasiList
  );

  assert.equal(result.prasyaratTerpenuhi, 6);
  assert.equal(result.prasyaratTotal, 6);
  assert.equal(result.semuaPrasyaratTerpenuhi, true);
  assert.equal(result.nilaiKomponen1.butirCount, 4);
  assert.equal(result.nilaiKomponen2.butirCount, 5);
  assert.equal(result.nilaiKomponen3.butirCount, 5);
  assert.ok(result.nilaiAkhir >= 81 && result.nilaiAkhir <= 100);
});

test('lowering all scores to 1 drops final score below threshold C', () => {
  const seed = createInitialWorkspaceState();
  for (const key of Object.keys(seed.assessments)) {
    seed.assessments[key] = { ...seed.assessments[key], skor: 1 };
  }
  seed.school = {
    ...seed.school,
    raporLiterasi: 40,
    raporNumerasi: 40,
    raporKarakter: 40,
    raporIklimKeamanan: 40,
    raporIklimKebinekaan: 40,
    raporKualitasPembelajaran: 40,
  };

  const result = calculateAccreditationResult(
    seed.school,
    seed.assessments,
    seed.dokumenList,
    seed.rtlList,
    seed.visitasiList
  );

  assert.equal(result.nilaiKomponen1.nilaiSkala100, 25);
  assert.equal(result.predikat, 'TT');
});

test('validateSchoolProfile rejects invalid NPSN and missing required fields', () => {
  const seed = createInitialWorkspaceState();
  assert.equal(validateSchoolProfile(seed.school), null);

  assert.ok(
    validateSchoolProfile({ ...seed.school, npsn: '1234' }) !== null
  );
  assert.ok(
    validateSchoolProfile({ ...seed.school, namaSekolah: 'A' }) !== null
  );
});

test('validateDokumenInput rejects empty title or penanggungJawab', () => {
  assert.ok(
    validateDokumenInput({
      judul: '',
      butirId: 'butir-1',
      jenisPembuktian: 'Telaah Dokumen',
      nomorArsip: '01',
      tautan: '',
      penanggungJawab: 'Guru Kelas',
      tanggalDokumen: '2026-12-01',
      status: 'Lengkap',
      catatan: '',
    }) !== null
  );

  assert.equal(
    validateDokumenInput({
      judul: 'Modul Ajar Matematika Kelas IV',
      butirId: 'butir-3',
      jenisPembuktian: 'Telaah Dokumen',
      nomorArsip: 'AKR-01',
      tautan: 'https://drive.sekolah.id/modul',
      penanggungJawab: 'Budi Santoso, S.Pd.',
      tanggalDokumen: '2026-12-01',
      status: 'Lengkap',
      catatan: 'Sudah ditelaah',
    }),
    null
  );
});
