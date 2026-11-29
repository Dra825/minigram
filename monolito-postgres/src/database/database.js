import { Pool } from 'pg'


const db = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || '5432',
    database: process.env.NAME || 'monolito',
    user: process.env.DB_USER || 'usuario',
    password: process.env.DB_PASSWORD || '123456',
    // password: 'a'
})

export default db;