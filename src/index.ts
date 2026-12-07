import "reflect-metadata";
import { AppDataSource } from "./config/typeorm.conf.js";


async function main(): Promise<void> {

    // apre la connessione al database
    await AppDataSource.initialize()

    try {
        console.log("Database initialized");

        // se sono presenti migrazioni le mostra nella console
        if (await AppDataSource.showMigrations()) {
            console.log("Pending migrations: npm run migration:run");
        }
    }
    finally {

        // chiude la connessione al database
        await AppDataSource.destroy()
    }
}

// intercetta l'errore e lo logga facendo terminare il processo
main().catch(err => {
    console.log(err);
    process.exitCode = 1;
})