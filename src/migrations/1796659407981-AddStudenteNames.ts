import { MigrationInterface, QueryRunner } from "typeorm";

export class AddStudenteNames1796659407981 implements MigrationInterface {
    name = 'AddStudenteNames1796659407981'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_student" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "matricola" varchar NOT NULL, "email" varchar NOT NULL, "bio" varchar(255), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "isActive" boolean NOT NULL DEFAULT (1), "firstName" varchar, "lastName" varchar, CONSTRAINT "UQ_46a144838953ab74eaba87527cc" UNIQUE ("matricola"), CONSTRAINT "UQ_a56c051c91dbe1068ad683f536e" UNIQUE ("email"))`);
        await queryRunner.query(`INSERT INTO "temporary_student"("id", "matricola", "email", "bio", "createdAt", "isActive") SELECT "id", "matricola", "email", "bio", "createdAt", "isActive" FROM "student"`);
        await queryRunner.query(`DROP TABLE "student"`);
        await queryRunner.query(`ALTER TABLE "temporary_student" RENAME TO "student"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "student" RENAME TO "temporary_student"`);
        await queryRunner.query(`CREATE TABLE "student" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "matricola" varchar NOT NULL, "email" varchar NOT NULL, "bio" varchar(255), "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "isActive" boolean NOT NULL DEFAULT (1), CONSTRAINT "UQ_46a144838953ab74eaba87527cc" UNIQUE ("matricola"), CONSTRAINT "UQ_a56c051c91dbe1068ad683f536e" UNIQUE ("email"))`);
        await queryRunner.query(`INSERT INTO "student"("id", "matricola", "email", "bio", "createdAt", "isActive") SELECT "id", "matricola", "email", "bio", "createdAt", "isActive" FROM "temporary_student"`);
        await queryRunner.query(`DROP TABLE "temporary_student"`);
    }

}
