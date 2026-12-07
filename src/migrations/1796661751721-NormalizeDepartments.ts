import { MigrationInterface, QueryRunner, Table, TableColumn } from "typeorm";

export class NormalizeDepartments1796661751721 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {

        // creazione tabella "department" => guarda l'entity 
        await queryRunner.createTable(new Table({
            name: "department",
            columns: [
                { name: "id", type: "integer", isPrimary: true, isGenerated: true, generationStrategy: "increment" },
                { name: "name", type: "varchar", isUnique: true },
            ],
        }), true);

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
        }), true);

        // spostamento dati, prende i nomi dei dipartimenti dentro la tabella "course" dove NOT NULL e prende solo
        // gli univoci e li inserisce nella tabella "department" nella colonna "name"
        await queryRunner.query(`
            INSERT INTO "department"("name")
            SELECT DISTINCT "department" 
            FROM "course"
            WHERE "department" IS NOT NULL
        `);

        // popola la tabella pivot "course_departments_department" collegando gli ID dei corsi e dei dipartimenti,
        // abbinandoli tramite il nome del dipartimento presente nella tabella "course"
        await queryRunner.query(`
            INSERT INTO "course_departments_department"("departmentId", "courseId")
            SELECT d."id", c."id" 
            FROM "course" c 
            JOIN "department" d ON 
            d."name" = c."department"
        `);

        // droppa la colonna department dalla tabella course
        await queryRunner.dropColumn("course", "department");
    }

    public async down(queryRunner: QueryRunner): Promise<void> {

        // aggiunge la colonna "department" alla tabella "course"
        await queryRunner.addColumn("course", new TableColumn({
            name: "department",
            type: "varchar",
            isNullable: true,
        }));

        // ripristina la colonna testuale "department" nella tabella "course" recuperando il nome 
        // del primo dipartimento associato tramite la tabella pivot (o stringa vuota se assente)
        await queryRunner.query(`
            UPDATE "course" SET "department" = COALESCE((
            SELECT d."name" FROM "department" d
            JOIN "course_departments_department" cd ON
            cd."departmentId" = d."id"
            WHERE cd."courseId" = "course"."id"
            LIMIT 1
            ), '')
        `);

        // prende la tabella "course"
        const course = await queryRunner.getTable("course");
        
        // trova la vecchia colonna
        const oldCol = course!.findColumnByName("department")!;
        
        // cambia la vecchia colonna della tabella "course" aggiornandola
        await queryRunner.changeColumn("course", oldCol, new TableColumn({
            name: "department",
            type: "varchar",
            isNullable: false,
        }));

        // droppa le tabelle create nel up
        await queryRunner.dropTable("course_departments_department");
        await queryRunner.dropTable("department");
    }

}
