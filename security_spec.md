# Security Specification — SIAP-SD (Administrasi Akreditasi Sekolah Dasar)

## 1. Data Invariants
1. Every `/schools/{schoolId}` document is owned strictly by `schoolId == request.auth.uid` with `request.auth.token.email_verified == true`.
2. Every subcollection document (`butirAssessments`, `dokumenBukti`, `rencanaTindakLanjut`, `jadwalVisitasi`) enforces Master Gate validation against the parent `/schools/{schoolId}` document (`exists(...)` and `get(...).data.ownerId == request.auth.uid`).
3. All document IDs (`schoolId`, `butirId`, `dokumenId`, `rtlId`, `agendaId`) match `^[a-zA-Z0-9_\-]+$` with max length 128.
4. All strings enforce explicit `.size()` bounds; all arrays (`prasyaratCompletedIds`, `checkedIndikatorIds`) are strictly bounded (`<= 10`).
5. All writes enforce `createdAt == request.time` on create and `updatedAt == request.time` on create/update, plus immutable `ownerId` and `createdAt`.
6. No blanket `isSignedIn()` reads or client-delegated `list` rules: `allow list` validates `isOwner(schoolId)` and `resource.data.ownerId == request.auth.uid`.

## 2. Dirty Dozen Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated read/write to `/schools/{uid}`.
2. Authenticated user with `email_verified: false` attempting write to `/schools/{uid}`.
3. User A attempting to read or list User B's `/schools/{userB}/dokumenBukti`.
4. Creating `/schools/{uid}` with spoofed `ownerId` not equal to `request.auth.uid`.
5. Shadow update adding an unexpected ghost field (`isVerified: true`) to `/schools/{uid}`.
6. Creating `butirAssessments/butir-1` with an invalid document ID containing `/` or length > 128.
7. Value poisoning: sending `npsn: "12345"` (not 8 digits) or `skor: 99` (outside 1..4).
8. Client timestamp spoofing: sending `createdAt` or `updatedAt` other than `request.time`.
9. Mutating immutable `ownerId` or `createdAt` during an update on `dokumenBukti`.
10. Unbounded array injection: sending 50 items in `checkedIndikatorIds` (> 10 limit).
11. Creating an orphaned subcollection doc under `/schools/{nonExistentId}/dokumenBukti/{id}`.
12. Deleting or updating a `rencanaTindakLanjut` doc by a non-owner user.
