import { MigrationInterface, QueryRunner } from "typeorm";

export class AddExamReviews1796668728775 implements MigrationInterface {
    name = 'AddExamReviews1796668728775'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "exam_review" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "grade" integer NOT NULL, "comment" text, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "studentId" integer NOT NULL, "courseId" integer NOT NULL, CONSTRAINT "UQ_review_courses_students" UNIQUE ("studentId", "courseId"), CONSTRAINT "CHK_examReviews_score" CHECK (typeof(grade) = 'integer' AND grade >= 18 AND grade <=30))`);
        await queryRunner.query(`CREATE TABLE "temporary_exam_review" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "grade" integer NOT NULL, "comment" text, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "studentId" integer NOT NULL, "courseId" integer NOT NULL, CONSTRAINT "UQ_review_courses_students" UNIQUE ("studentId", "courseId"), CONSTRAINT "CHK_examReviews_score" CHECK (typeof(grade) = 'integer' AND grade >= 18 AND grade <=30), CONSTRAINT "FK_ebbfa836093db5b4c0b5c8f6b3f" FOREIGN KEY ("studentId") REFERENCES "student" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION, CONSTRAINT "FK_79c14272ccd9428c1e22cc577fb" FOREIGN KEY ("courseId") REFERENCES "course" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_exam_review"("id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId") SELECT "id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId" FROM "exam_review"`);
        await queryRunner.query(`DROP TABLE "exam_review"`);
        await queryRunner.query(`ALTER TABLE "temporary_exam_review" RENAME TO "exam_review"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "exam_review" RENAME TO "temporary_exam_review"`);
        await queryRunner.query(`CREATE TABLE "exam_review" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "grade" integer NOT NULL, "comment" text, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "studentId" integer NOT NULL, "courseId" integer NOT NULL, CONSTRAINT "UQ_review_courses_students" UNIQUE ("studentId", "courseId"), CONSTRAINT "CHK_examReviews_score" CHECK (typeof(grade) = 'integer' AND grade >= 18 AND grade <=30))`);
        await queryRunner.query(`INSERT INTO "exam_review"("id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId") SELECT "id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId" FROM "temporary_exam_review"`);
        await queryRunner.query(`DROP TABLE "temporary_exam_review"`);
        await queryRunner.query(`DROP TABLE "exam_review"`);
    }

}
