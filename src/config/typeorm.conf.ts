import { DataSource } from "typeorm";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// siccome non esiste il "__dirname" su module
const currDir = dirname(fileURLToPath(import.meta.url));

export const AppDataSource = new DataSource({
    type: "better-sqlite3",
    database: join(currDir, "..", "db", "UniCourse.sqlite"),
    entities: [join(currDir, "..", "entities", "*.ts")],
    migrations: [join(currDir, "..", "migrations", "*.ts")],
    logging: true,
    synchronize: false
})