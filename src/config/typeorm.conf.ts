import { DataSource } from "typeorm";
import { } from "node:path";
import { } from "node:url";

export const AppDataSource = new DataSource({
    type: "better-sqlite3",
    database: "",
    entities: "",
    migrations: ""
})