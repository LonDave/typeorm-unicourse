import { MigrationInterface, QueryRunner } from "typeorm";

export class AddCatalogIndexes1796670660385 implements MigrationInterface {
    name = 'AddCatalogIndexes1796670660385'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE INDEX "IDX_examReview_course" ON "exam_review" ("courseId") `);
        await queryRunner.query(`CREATE INDEX "IDX_academicYear_title" ON "course" ("academicYear", "title") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_academicYear_title"`);
        await queryRunner.query(`DROP INDEX "IDX_examReview_course"`);
    }

}
