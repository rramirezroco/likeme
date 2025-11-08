import pg from 'pg'

import 'dotenv/config'

const { DB_HOST, DB_USER, DB_PASSWORD, DB_DATABASE, DB_PORT } = process.env

const pool = new pg.Pool({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_DATABASE,
    port: DB_PORT,
    allowExitOnIdle: true
})

export const getPosts = async () => {
    const { rows } = await pool.query('Select *  from posts')
    return rows
}

export const agregarPost = async (titulo, url, descripcion) => {
    const consulta = 'INSERT INTO posts (titulo, img, descripcion) values ($1, $2, $3)'
    const values = [titulo, url, descripcion]
    const result = await pool.query(consulta, values)
} 
