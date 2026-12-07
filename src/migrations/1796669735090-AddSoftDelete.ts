import { MigrationInterface, QueryRunner } from "typeorm";

export class AddSoftDelete1796669735090 implements MigrationInterface {
    name = 'AddSoftDelete1796669735090'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_student" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "matricola" varchar NOT NULL, "email" varchar NOT NULL, "bio" varchar(255), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "isActive" boolean NOT NULL DEFAULT (1), "firstName" varchar, "lastName" varchar, "deletedAt" date, CONSTRAINT "UQ_a56c051c91dbe1068ad683f536e" UNIQUE ("email"), CONSTRAINT "UQ_46a144838953ab74eaba87527cc" UNIQUE ("matricola"))`);
        await queryRunner.query(`INSERT INTO "temporary_student"("id", "matricola", "email", "bio", "createdAt", "isActive", "firstName", "lastName") SELECT "id", "matricola", "email", "bio", "createdAt", "isActive", "firstName", "lastName" FROM "student"`);
        await queryRunner.query(`DROP TABLE "student"`);
        await queryRunner.query(`ALTER TABLE "temporary_student" RENAME TO "student"`);
        await queryRunner.query(`CREATE TABLE "temporary_course" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar NOT NULL, "professor" varchar NOT NULL, "academicYear" integer NOT NULL, "cfu" integer NOT NULL, "syllabus" varchar, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "deletedAt" date)`);
        await queryRunner.query(`INSERT INTO "temporary_course"("id", "title", "professor", "academicYear", "cfu", "syllabus", "createdAt") SELECT "id", "title", "professor", "academicYear", "cfu", "syllabus", "createdAt" FROM "course"`);
        await queryRunner.query(`DROP TABLE "course"`);
        await queryRunner.query(`ALTER TABLE "temporary_course" RENAME TO "course"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "course" RENAME TO "temporary_course"`);
        await queryRunner.query(`CREATE TABLE "course" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "title" varchar NOT NULL, "professor" varchar NOT NULL, "academicYear" integer NOT NULL, "cfu" integer NOT NULL, "syllabus" varchar, "createdAt" datetime NOT NULL DEFAULT (datetime('now')))`);
        await queryRunner.query(`INSERT INTO "course"("id", "title", "professor", "academicYear", "cfu", "syllabus", "createdAt") SELECT "id", "title", "professor", "academicYear", "cfu", "syllabus", "createdAt" FROM "temporary_course"`);
        await queryRunner.query(`DROP TABLE "temporary_course"`);
        await queryRunner.query(`ALTER TABLE "student" RENAME TO "temporary_student"`);
        await queryRunner.query(`CREATE TABLE "student" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "matricola" varchar NOT NULL, "email" varchar NOT NULL, "bio" varchar(255), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "isActive" boolean NOT NULL DEFAULT (1), "firstName" varchar, "lastName" varchar, CONSTRAINT "UQ_a56c051c91dbe1068ad683f536e" UNIQUE ("email"), CONSTRAINT "UQ_46a144838953ab74eaba87527cc" UNIQUE ("matricola"))`);
        await queryRunner.query(`INSERT INTO "student"("id", "matricola", "email", "bio", "createdAt", "isActive", "firstName", "lastName") SELECT "id", "matricola", "email", "bio", "createdAt", "isActive", "firstName", "lastName" FROM "temporary_student"`);
        await queryRunner.query(`DROP TABLE "temporary_student"`);
    }

}
