# UniCourse — TypeORM & SQLite

**Dominio:** Portale universitario con studenti (`Student`), corsi (`Course`), piano di studi (`enrollment`), dipartimenti/aree disciplinari (`Department`), esami/valutazioni (`ExamReview`) e statistiche dei corsi.  
**Regola fondamentale:** `synchronize: false` per tutta la durata dell'esercitazione. Evolvi lo schema un passo alla volta senza eliminare `database.sqlite`.

---

## Riepilogo degli 11 Step

| Step | Migrazione | Obiettivo tecnico |
| --- | --- | --- |
| 0 | — | Setup TypeScript + TypeORM (`better-sqlite3`) + script CLI migrazioni |
| 1 | `InitialSchema` | `Student`, `Course`, relazione `@ManyToMany` (`student_courses_course`) + seed iniziale |
| 2 | `AddStudentStatus` | Flag `isActive` con default `true` |
| 3 | `AddStudentNames` | Campi opzionali `firstName` e `lastName` |
| 4 | `NormalizeDepartments` | Normalizzazione da stringa `department` a entità `Department` (N:M) con migrazione manuale + test rollback |
| 5 | `AddExamReviews` | Entità `ExamReview` con `@Unique`, `@Check` e `RESTRICT` |
| 6 | `AddSoftDelete` | Soft delete (`@DeleteDateColumn`) su `Student` e `Course` |
| 7 | *(nessuna)* | `@RelationId` su `ExamReview` |
| 8 | `AddCatalogIndexes` | `@Index` composto su `Course` e singolo su `ExamReview` + `EXPLAIN QUERY PLAN` |
| 9 | `AddReviewVersion` | `@VersionColumn` su `ExamReview` e test conflitto concorrente |
| 10 | *(nessuna)* | `@VirtualColumn` su `Course` per media voti |
| 11 | `CreateCourseStatistics` | `@ViewEntity` e `@ViewColumn` per vista `course_statistics` |

---

## Dettaglio operativo

### Step 0 — Setup
Prepara `package.json`, `tsconfig.json` (decoratori legacy + metadata), `src/data-source.ts` (`synchronize: false`) e `src/index.ts` (controllo `showMigrations()`).

### Step 1 — Entità iniziali e Seed (`InitialSchema`)
* **`Student`**: `id`, `matricola` (unique), `email` (unique), `bio` (`string | null`), `createdAt`, `studyPlan: Course[]` (`@ManyToMany` con `@JoinTable` esplicito `student_courses_course` con `studentId` e `courseId`).
* **`Course`**: `id`, `title`, `professor`, `academicYear` (number), `cfu` (number), `department` (stringa semplice), `syllabus` (`string | null`), `createdAt`, `enrolledStudents: Student[]`.
* Genera ed esegui `InitialSchema`.
* Inserisci tramite un file temporaneo `src/seed.ts` (in transazione) almeno **2 studenti** e **3 corsi** (due dello stesso dipartimento, es. `"Informatica"`, e uno `"Matematica"`), iscrivendo gli studenti ai corsi. Elimina poi `src/seed.ts`.

### Step 2 e Step 3 — Evoluzione profilo studente (`AddStudentStatus`, `AddStudentNames`)
* **Step 2:** Aggiungi `isActive: boolean` con `@Column({ default: true })` su `Student`. Genera ed esegui `AddStudentStatus`.
* **Step 3:** Aggiungi `firstName` e `lastName` (`string | null`, ricordando `type: "varchar"`). Genera ed esegui `AddStudentNames`.

### Step 4 — Normalizzazione dei dipartimenti (`NormalizeDepartments`)
Un corso può essere mutuato tra più dipartimenti: trasforma `Course.department` in una relazione molti-a-molti `Course` <-> `Department` tramite tabella ponte `course_departments_department`.
* Crea l'entità `Department` (`id`, `name` unique, `courses`) e aggiorna `Course`.
* Crea una migrazione **vuota** (`migration:create`) `NormalizeDepartments`:
  * In `up()`: crea `department` e `course_departments_department` (con FK e indici), estrai i nomi distinti da `course.department`, popola la tabella ponte e rimuovi `department` da `course`.
  * In `down()`: ricostruisci `course` con la colonna `department` valorizzata al primo dipartimento alfabetico (o `'Unknown'`), aggiorna `sqlite_sequence` ed elimina le nuove tabelle.
* Esegui la migrazione, verifica `PRAGMA foreign_key_check;`, testa `migration:revert` e riapplica `migration:run`.

### Step 5 — Valutazioni degli esami (`AddExamReviews`)
Crea `ExamReview`:
* Relazioni obbligatorie `@ManyToOne` verso `Student` (`studentId`) e `Course` (`courseId`) con `onDelete: "RESTRICT"`.
* `grade`: voto intero da `18` a `30` (imponi il vincolo con `@Check`, verificando anche `typeof(grade) = 'integer'`).
* `comment`: `text`, nullable; `createdAt`, `updatedAt`.
* Vincolo `@Unique` sulla coppia `["student", "course"]`.
* Genera ed esegui `AddExamReviews`, poi verifica in SQLite che voti fuori range (es. `17` o `31`) e recensioni duplicate vengano rifiutati.

### Step 6 e Step 7 — Soft Delete (`AddSoftDelete`) e `@RelationId`
* **Step 6:** Aggiungi `@DeleteDateColumn() deletedAt: Date | null;` a `Student` e `Course`. Genera ed esegui `AddSoftDelete` e verifica `softDelete()`, `withDeleted: true` e `restore()`.
* **Step 7:** Aggiungi su `ExamReview` le proprietà di sola lettura `studentId` e `courseId` decorate con `@RelationId` e verifica che siano lette senza caricare le relazioni.

### Step 8 e Step 9 — Indici (`AddCatalogIndexes`) e Concorrenza (`AddReviewVersion`)
* **Step 8:** Aggiungi su `Course` un `@Index` composto su `["academicYear", "title"]` e su `ExamReview` un `@Index` su `["course"]`. Genera ed esegui `AddCatalogIndexes`, confrontando `EXPLAIN QUERY PLAN` prima e dopo.
* **Step 9:** Aggiungi `@VersionColumn() version: number;` su `ExamReview`, genera ed esegui `AddReviewVersion`, e scrivi uno script che dimostri il rilevamento di un conflitto tra due aggiornamenti concorrenti partiti dalla stessa versione.

### Step 10 e Step 11 — Calcoli e Vista Dashboard (`@VirtualColumn` e `CreateCourseStatistics`)
* **Step 10:** Aggiungi su `Course` una `@VirtualColumn` `averageGrade: number | null` che calcoli `AVG(r."grade")` considerando solo studenti con `deletedAt IS NULL`. Verifica che `PRAGMA table_info('course')` non mostri la colonna.
* **Step 11:** Crea `CourseStatistics` (`@ViewEntity` mappata sulla vista `course_statistics`) con `courseId`, `title`, `academicYear`, `reviewCount`, `averageGrade`, `enrolledCount`. Usa due subquery aggregate in `LEFT JOIN` per evitare prodotti cartesiani, escludi corsi e studenti con `deletedAt IS NOT NULL`, genera ed esegui `CreateCourseStatistics`, e verifica che la vista rifletta dinamicamente i cambiamenti in una transazione con rollback.