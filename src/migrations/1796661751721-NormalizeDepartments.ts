import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class NormalizeDepartments1796661751721 implements MigrationInterface {
    name = 'NormalizeDepartments1796661751721'

    public async up(queryRunner: QueryRunner): Promise<void> {

        // creazione tabella "department" => guarda l'entity 
        await queryRunner.createTable(new Table({
            name: "department",
            columns: [
                { name: "id", type: "integer", isPrimary: true, isGenerated: true, generationStrategy: "increment" },
                { name: "name", type: "varchar", isUnique: true },
            ],
        }), false);

        // creazione tabella ponte => guarda dove presente la relazione molti a molti
        await queryRunner.createTable(new Table({
            name: "course_departments_department",
            columns: [
                { name: "departmentId", type: "integer", isPrimary: true },
                { name: "courseId", type: "integer", isPrimary: true }
            ],
            foreignKeys: [
                { columnNames: ["departmentId"], referencedTableName: "department", referencedColumnNames: ["id"], onDelete: "CASCADE", onUpdate: "CASCADE" },
                { columnNames: ["courseId"], referencedTableName: "course", referencedColumnNames: ["id"], onDelete: "CASCADE", onUpdate: "CASCADE" },
            ],
            indices: [
                { columnNames: ["departmentId"] },
                { columnNames: ["courseId"] }
            ],
        }), false);

        // spostamento dati, prende i nomi dei dipartimenti dentro la tabella "course" escludendo stringhe vuote o spazi e prende solo
        // gli univoci e li inserisce nella tabella "department" nella colonna "name"
        await queryRunner.query(`
            INSERT INTO "department"("name")
            SELECT DISTINCT TRIM("department")
            FROM "course"
            WHERE TRIM("department") <> ''
        `);

        // popola la tabella pivot "course_departments_department" collegando gli ID dei corsi e dei dipartimenti,
        // abbinandoli tramite il nome del dipartimento presente nella tabella "course"
        await queryRunner.query(`
            INSERT INTO "course_departments_department"("departmentId", "courseId")
            SELECT d."id", c."id" 
            FROM "course" c 
            JOIN "department" d ON
            d."name" = TRIM(c."department")
        `);

        // droppa la colonna department dalla tabella course
        await queryRunner.query(`ALTER TABLE "course" DROP COLUMN "department"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {

        // aggiunge la colonna senza ricreare la tabella "course":
        // niente DROP TABLE, quindi niente cascade sulle tabelle ponte
        await queryRunner.query(`
        ALTER TABLE "course" 
        ADD COLUMN "department" varchar NOT NULL DEFAULT ''
    `);

        // ripristina il nome del (primo) dipartimento associato a ogni corso
        await queryRunner.query(`
        UPDATE "course" SET "department" = COALESCE((
        SELECT d."name" FROM "department" d
        JOIN "course_departments_department" cd ON
        cd."departmentId" = d."id"
        WHERE cd."courseId" = "course"."id"
        ORDER BY d."id"
        LIMIT 1
        ), '')
    `);

        // droppa le tabelle create nel up
        await queryRunner.dropTable("course_departments_department");
        await queryRunner.dropTable("department");
    }

}
