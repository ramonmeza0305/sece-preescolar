# Especificación de Seguridad Firestore (SECE-Preescolar)

## 1. Invariantes de Datos
1. **Identidad de Practicante**: Un documento en `practitioners/{uid}` solo puede ser creado/actualizado por el propietario verificado (`request.auth.uid == uid && request.auth.token.email_verified == true`), sin campos de privilegio autoasignables (`role`/`isAdmin` prohibidos).
2. **Propiedad de Evaluaciones**: Todo documento en `evaluations/{evaluationId}` y `submissions/{submissionId}` requiere que exista previamente el perfil en `practitioners/{uid}` y que `ownerId == request.auth.uid`.
3. **Inmutabilidad de Dictámenes Auditados**: Una vez creado un documento en `submissions/{submissionId}` con `status == 'auditado'`, ninguna actualización posterior es permitida (`allow update: if false`).
4. **Integridad Temporal y Límites de Tamaño**: `createdAt` y `updatedAt` deben coincidir estrictamente con `request.time`; todas las cadenas y mapas tienen límites máximos de longitud y claves explícitas (`hasAll` + `hasOnly`).
5. **Consultas Seguras (`list`)**: Ninguna colección permite `list` abierto. Solo `resource.data.ownerId == request.auth.uid` o `isAdmin()` (supervisor clínico verificado) pueden listar registros.
6. **Temporalidad de Entrega Exclusiva del Supervisor**: El documento `config/supervisorSettings` solo puede ser creado o actualizado por `isAdmin()` (`rmezag@bcedu.mx` con correo verificado), con `deliveryDays` acotado entre 1 y 365 y `list` bloqueado.

## 2. Casos Adversarios (Dirty Dozen)
1. **Spoofing de UID al crear perfil**: `{ uid: "otro_uid", fullName: "Juan", ... }` -> Rechazado por `data.uid == request.auth.uid`.
2. **Campo fantasma / auto-privilegio (`isAdmin: true`)**: `{ uid, fullName, ..., isAdmin: true }` -> Rechazado por `hasOnly(...)`.
3. **Usuario con email no verificado**: `email_verified: false` -> Rechazado por `isSignedIn()`.
4. **ID de documento malicioso / inyección de ruta**: `evaluationId = "../admin/1"` -> Rechazado por `isValidId(id)`.
5. **Suplantación de `ownerId` en evaluación**: `{ ownerId: "victima_uid", ... }` -> Rechazado por `data.ownerId == request.auth.uid`.
6. **Creación huérfana sin perfil de practicante**: Crear en `evaluations` sin existir `practitioners/{uid}` -> Rechazado por `exists(...)`.
7. **Falsificación de timestamp cliente**: `createdAt: Timestamp(2020-01-01)` -> Rechazado por `incoming().createdAt == request.time`.
8. **Alteración de `ownerId` o `caseId` en actualización**: Cambiar `caseId` en `update` -> Rechazado por `affectedKeys().hasOnly(...)` e invariantes de inmutabilidad.
9. **Sobrecarga de payload (DoS / Wallet)**: `diagnosticJustification` de 50,000 caracteres o `dollScores` con 500 llaves -> Rechazado por `.size() <= 3000` y `.size() <= 24`.
10. **Modificación de dictamen auditado**: `update` sobre `submissions/{id}` -> Rechazado por `allow update: if false`.
11. **Scraping de perfiles de otros practicantes**: `list` en `practitioners` por no-admin -> Rechazado por `allow list: if isAdmin()`.
12. **Lectura de evaluaciones ajenas**: `list` en `evaluations` sin filtro `ownerId == request.auth.uid` -> Rechazado por `resource.data.ownerId == request.auth.uid || isAdmin()`.
13. **Alteración no autorizada de días de entrega**: Practicante intenta escribir en `config/supervisorSettings` -> Rechazado por `isAdmin()`.

