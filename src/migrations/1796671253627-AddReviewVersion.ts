import { MigrationInterface, QueryRunner } from "typeorm";

export class AddReviewVersion1796671253627 implements MigrationInterface {
    name = 'AddReviewVersion1796671253627'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_examReview_course"`);
        await queryRunner.query(`CREATE TABLE "temporary_exam_review" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "grade" integer NOT NULL, "comment" text, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "studentId" integer NOT NULL, "courseId" integer NOT NULL, "verision" integer NOT NULL, CONSTRAINT "UQ_review_courses_students" UNIQUE ("studentId", "courseId"), CONSTRAINT "CHK_examReviews_score" CHECK ((typeof(grade) = 'integer' AND grade >= 18 AND grade <=30)), CONSTRAINT "FK_79c14272ccd9428c1e22cc577fb" FOREIGN KEY ("courseId") REFERENCES "course" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION, CONSTRAINT "FK_ebbfa836093db5b4c0b5c8f6b3f" FOREIGN KEY ("studentId") REFERENCES "student" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_exam_review"("id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId") SELECT "id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId" FROM "exam_review"`);
        await queryRunner.query(`DROP TABLE "exam_review"`);
        await queryRunner.query(`ALTER TABLE "temporary_exam_review" RENAME TO "exam_review"`);
        await queryRunner.query(`CREATE INDEX "IDX_examReview_course" ON "exam_review" ("courseId") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_examReview_course"`);
        await queryRunner.query(`ALTER TABLE "exam_review" RENAME TO "temporary_exam_review"`);
        await queryRunner.query(`CREATE TABLE "exam_review" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "grade" integer NOT NULL, "comment" text, "createdAt" datetime NOT NULL DEFAULT (datetime('now')), "updatedAt" datetime NOT NULL DEFAULT (datetime('now')), "studentId" integer NOT NULL, "courseId" integer NOT NULL, CONSTRAINT "UQ_review_courses_students" UNIQUE ("studentId", "courseId"), CONSTRAINT "CHK_examReviews_score" CHECK ((typeof(grade) = 'integer' AND grade >= 18 AND grade <=30)), CONSTRAINT "FK_79c14272ccd9428c1e22cc577fb" FOREIGN KEY ("courseId") REFERENCES "course" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION, CONSTRAINT "FK_ebbfa836093db5b4c0b5c8f6b3f" FOREIGN KEY ("studentId") REFERENCES "student" ("id") ON DELETE RESTRICT ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "exam_review"("id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId") SELECT "id", "grade", "comment", "createdAt", "updatedAt", "studentId", "courseId" FROM "temporary_exam_review"`);
        await queryRunner.query(`DROP TABLE "temporary_exam_review"`);
        await queryRunner.query(`CREATE INDEX "IDX_examReview_course" ON "exam_review" ("courseId") `);
    }

}
