import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1796655435860 implements MigrationInterface {
    name = 'InitialSchema1796655435860'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "student" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "matricola" varchar NOT NULL, "email" varchar NOT NULL, "bio" varchar(255), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), CONSTRAINT "UQ_46a144838953ab74eaba87527cc" UNIQUE ("matricola"), CONSTRAINT "UQ_a56c051c91dbe1068ad683f536e" UNIQUE ("email"))`);
        await queryRunner.query(`CREATE TABLE "course" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar NOT NULL, "professor" varchar NOT NULL, "academicYear" integer NOT NULL, "cfu" integer NOT NULL, "department" varchar NOT NULL, "syllabus" varchar, "createdAt" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`CREATE TABLE "student_courses_course" ("courseId" integer NOT NULL, "studentId" integer NOT NULL, PRIMARY KEY ("courseId", "studentId"))`);
        await queryRunner.query(`CREATE INDEX "IDX_d13666d470035a399961e1d08c" ON "student_courses_course" ("courseId") `);
        await queryRunner.query(`CREATE INDEX "IDX_29e49d9ad51ffb927f488f0802" ON "student_courses_course" ("studentId") `);
        await queryRunner.query(`DROP INDEX "IDX_d13666d470035a399961e1d08c"`);
        await queryRunner.query(`DROP INDEX "IDX_29e49d9ad51ffb927f488f0802"`);
        await queryRunner.query(`CREATE TABLE "temporary_student_courses_course" ("courseId" integer NOT NULL, "studentId" integer NOT NULL, CONSTRAINT "FK_d13666d470035a399961e1d08cb" FOREIGN KEY ("courseId") REFERENCES "course" ("id") ON DELETE CASCADE ON UPDATE CASCADE, CONSTRAINT "FK_29e49d9ad51ffb927f488f0802e" FOREIGN KEY ("studentId") REFERENCES "student" ("id") ON DELETE CASCADE ON UPDATE CASCADE, PRIMARY KEY ("courseId", "studentId"))`);
        await queryRunner.query(`INSERT INTO "temporary_student_courses_course"("courseId", "studentId") SELECT "courseId", "studentId" FROM "student_courses_course"`);
        await queryRunner.query(`DROP TABLE "student_courses_course"`);
        await queryRunner.query(`ALTER TABLE "temporary_student_courses_course" RENAME TO "student_courses_course"`);
        await queryRunner.query(`CREATE INDEX "IDX_d13666d470035a399961e1d08c" ON "student_courses_course" ("courseId") `);
        await queryRunner.query(`CREATE INDEX "IDX_29e49d9ad51ffb927f488f0802" ON "student_courses_course" ("studentId") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_29e49d9ad51ffb927f488f0802"`);
        await queryRunner.query(`DROP INDEX "IDX_d13666d470035a399961e1d08c"`);
        await queryRunner.query(`ALTER TABLE "student_courses_course" RENAME TO "temporary_student_courses_course"`);
        await queryRunner.query(`CREATE TABLE "student_courses_course" ("courseId" integer NOT NULL, "studentId" integer NOT NULL, PRIMARY KEY ("courseId", "studentId"))`);
        await queryRunner.query(`INSERT INTO "student_courses_course"("courseId", "studentId") SELECT "courseId", "studentId" FROM "temporary_student_courses_course"`);
        await queryRunner.query(`DROP TABLE "temporary_student_courses_course"`);
        await queryRunner.query(`CREATE INDEX "IDX_29e49d9ad51ffb927f488f0802" ON "student_courses_course" ("studentId") `);
        await queryRunner.query(`CREATE INDEX "IDX_d13666d470035a399961e1d08c" ON "student_courses_course" ("courseId") `);
        await queryRunner.query(`DROP INDEX "IDX_29e49d9ad51ffb927f488f0802"`);
        await queryRunner.query(`DROP INDEX "IDX_d13666d470035a399961e1d08c"`);
        await queryRunner.query(`DROP TABLE "student_courses_course"`);
        await queryRunner.query(`DROP TABLE "course"`);
        await queryRunner.query(`DROP TABLE "student"`);
    }

}
