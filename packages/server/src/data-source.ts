import "reflect-metadata";
import { DataSource } from "typeorm";
import mysql from "mysql2/promise";
import { User } from "./entity/User"; // 👈 dışarı alındı
import { AppletId } from "./utils/constants";

const DB_NAME = AppletId.replaceAll('.', '_');

console.log('Env s')
console.log({
    host: process.env._APP_DB_HOST,
    port: Number(process.env._APP_DB_PORT),
    user: process.env._APP_DB_USER,
    password: process.env._APP_DB_PASS,
})
export async function ensureDatabaseExists() {
    const conn = await mysql.createConnection({
        host: process.env._APP_DB_HOST,
        port: Number(process.env._APP_DB_PORT),
        user: process.env._APP_DB_USER,
        password: process.env._APP_DB_PASS,
    });

    try {
        const createSql = `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;`;
        await conn.query(createSql);
        console.log(`✅ Database '${DB_NAME}' hazır.`);
    } finally {
        await conn.end();
    }
}

export const AppDataSource = new DataSource({
    type: "mysql",
    host: process.env._APP_DB_HOST,
    port: Number(process.env._APP_DB_PORT),
    username: process.env._APP_DB_USER,
    password: process.env._APP_DB_PASS,
    database: DB_NAME,
    synchronize: true,
    logging: false,
    entities: [
        User
    ], // 👈 doğrudan import edilen entity
});
