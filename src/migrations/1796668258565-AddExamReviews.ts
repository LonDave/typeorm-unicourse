import { MigrationInterface, QueryRunner } from "typeorm";

export class AddExamReviews1796668258565 implements MigrationInterface {
    name = 'AddExamReviews1796668258565'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_f4464e0308f86ac2add79fffdf"`);
        await queryRunner.query(`DROP INDEX "IDX_c6ad859691a3f10ad7f8fe9742"`);
        await queryRunner.query(`CREATE TABLE "temporary_course_departments_department" ("departmentId" integer NOT NULL, "courseId" integer NOT NULL, CONSTRAINT "FK_f4464e0308f86ac2add79fffdf1" FOREIGN KEY ("courseId") REFERENCES "course" ("id") ON DELETE CASCADE ON UPDATE CASCADE, PRIMARY KEY ("departmentId", "courseId"))`);
        await queryRunner.query(`INSERT INTO "temporary_course_departments_department"("departmentId", "courseId") SELECT "departmentId", "courseId" FROM "course_departments_department"`);
        await queryRunner.query(`DROP TABLE "course_departments_department"`);
        await queryRunner.query(`ALTER TABLE "temporary_course_departments_department" RENAME TO "course_departments_department"`);
        await queryRunner.query(`CREATE INDEX "IDX_f4464e0308f86ac2add79fffdf" ON "course_departments_department" ("courseId") `);
        await queryRunner.query(`CREATE INDEX "IDX_c6ad859691a3f10ad7f8fe9742" ON "course_departments_department" ("departmentId") `);
        await queryRunner.query(`CREATE TABLE "exam_review" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "grade" integer NOT NULL, "comment" text, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "studentId" integer NOT NULL, "courseId" integer NOT NULL, CONSTRAINT "UQ_review_courses_students" UNIQUE ("studentId", "courseId"), CONSTRAINT "CHK_examReviews_score" CHECK (typeof(grade) = 'integer' AND grade >= 18 AND grade <=30))`);
        await queryRunner.query(`CREATE TABLE "temporary_exam_review" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "grade" integer NOT NULL, "comment" text, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "studentId" integer NOT NULL, "courseId" integer NOT NULL, CONSTRAINT "UQ_review_courses_students" UNIQUE ("studentId", "courseId"), CONSTRAINT "CHK_examReviews_score" CHECK (typeof(grade) = 'integer' AND grade >= 18 AND grade <=30), CONSTRAINT "FK_ebbfa836093db5b4c0b5c8f6b3f" FOREIGN KEY ("studentId") REFERENCES "student" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION, CONSTRAINT "FK_79c14272ccd9428c1e22cc577fb" FOREIGN KEY ("courseId") REFERENCES "course" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_exam_review"("id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId") SELECT "id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId" FROM "exam_review"`);
        await queryRunner.query(`DROP TABLE "exam_review"`);
        await queryRunner.query(`ALTER TABLE "temporary_exam_review" RENAME TO "exam_review"`);
        await queryRunner.query(`DROP INDEX "IDX_f4464e0308f86ac2add79fffdf"`);
        await queryRunner.query(`DROP INDEX "IDX_c6ad859691a3f10ad7f8fe9742"`);
        await queryRunner.query(`CREATE TABLE "temporary_course_departments_department" ("departmentId" integer NOT NULL, "courseId" integer NOT NULL, CONSTRAINT "FK_f4464e0308f86ac2add79fffdf1" FOREIGN KEY ("courseId") REFERENCES "course" ("id") ON DELETE CASCADE ON UPDATE CASCADE, CONSTRAINT "FK_c6ad859691a3f10ad7f8fe97420" FOREIGN KEY ("departmentId") REFERENCES "department" ("id") ON DELETE CASCADE ON UPDATE CASCADE, PRIMARY KEY ("departmentId", "courseId"))`);
        await queryRunner.query(`INSERT INTO "temporary_course_departments_department"("departmentId", "courseId") SELECT "departmentId", "courseId" FROM "course_departments_department"`);
        await queryRunner.query(`DROP TABLE "course_departments_department"`);
        await queryRunner.query(`ALTER TABLE "temporary_course_departments_department" RENAME TO "course_departments_department"`);
        await queryRunner.query(`CREATE INDEX "IDX_f4464e0308f86ac2add79fffdf" ON "course_departments_department" ("courseId") `);
        await queryRunner.query(`CREATE INDEX "IDX_c6ad859691a3f10ad7f8fe9742" ON "course_departments_department" ("departmentId") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_c6ad859691a3f10ad7f8fe9742"`);
        await queryRunner.query(`DROP INDEX "IDX_f4464e0308f86ac2add79fffdf"`);
        await queryRunner.query(`ALTER TABLE "course_departments_department" RENAME TO "temporary_course_departments_department"`);
        await queryRunner.query(`CREATE TABLE "course_departments_department" ("departmentId" integer NOT NULL, "courseId" integer NOT NULL, CONSTRAINT "FK_f4464e0308f86ac2add79fffdf1" FOREIGN KEY ("courseId") REFERENCES "course" ("id") ON DELETE CASCADE ON UPDATE CASCADE, PRIMARY KEY ("departmentId", "courseId"))`);
        await queryRunner.query(`INSERT INTO "course_departments_department"("departmentId", "courseId") SELECT "departmentId", "courseId" FROM "temporary_course_departments_department"`);
        await queryRunner.query(`DROP TABLE "temporary_course_departments_department"`);
        await queryRunner.query(`CREATE INDEX "IDX_c6ad859691a3f10ad7f8fe9742" ON "course_departments_department" ("departmentId") `);
        await queryRunner.query(`CREATE INDEX "IDX_f4464e0308f86ac2add79fffdf" ON "course_departments_department" ("courseId") `);
        await queryRunner.query(`ALTER TABLE "exam_review" RENAME TO "temporary_exam_review"`);
        await queryRunner.query(`CREATE TABLE "exam_review" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "grade" integer NOT NULL, "comment" text, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "studentId" integer NOT NULL, "courseId" integer NOT NULL, CONSTRAINT "UQ_review_courses_students" UNIQUE ("studentId", "courseId"), CONSTRAINT "CHK_examReviews_score" CHECK (typeof(grade) = 'integer' AND grade >= 18 AND grade <=30))`);
        await queryRunner.query(`INSERT INTO "exam_review"("id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId") SELECT "id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId" FROM "temporary_exam_review"`);
        await queryRunner.query(`DROP TABLE "temporary_exam_review"`);
        await queryRunner.query(`DROP TABLE "exam_review"`);
        await queryRunner.query(`DROP INDEX "IDX_c6ad859691a3f10ad7f8fe9742"`);
        await queryRunner.query(`DROP INDEX "IDX_f4464e0308f86ac2add79fffdf"`);
        await queryRunner.query(`ALTER TABLE "course_departments_department" RENAME TO "temporary_course_departments_department"`);
        await queryRunner.query(`CREATE TABLE "course_departments_department" ("departmentId" integer NOT NULL, "courseId" integer NOT NULL, CONSTRAINT "FK_f4464e0308f86ac2add79fffdf1" FOREIGN KEY ("courseId") REFERENCES "course" ("id") ON DELETE CASCADE ON UPDATE CASCADE, CONSTRAINT "FK_c6ad859691a3f10ad7f8fe97420" FOREIGN KEY ("departmentId") REFERENCES "deparment" ("id") ON DELETE CASCADE ON UPDATE CASCADE, PRIMARY KEY ("departmentId", "courseId"))`);
        await queryRunner.query(`INSERT INTO "course_departments_department"("departmentId", "courseId") SELECT "departmentId", "courseId" FROM "temporary_course_departments_department"`);
        await queryRunner.query(`DROP TABLE "temporary_course_departments_department"`);
        await queryRunner.query(`CREATE INDEX "IDX_c6ad859691a3f10ad7f8fe9742" ON "course_departments_department" ("departmentId") `);
        await queryRunner.query(`CREATE INDEX "IDX_f4464e0308f86ac2add79fffdf" ON "course_departments_department" ("courseId") `);
    }

}
