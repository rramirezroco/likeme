import pool from '../../db/config.js'

export const getPostsModel = async () => {
    const { rows } = await pool.query('Select *  from posts')
    return rows
}

export const agregarPostModel = async (titulo, url, descripcion) => {
    const consulta = 'INSERT INTO posts (titulo, img, descripcion, likes) values ($1, $2, $3, 0)'
    const values = [titulo, url, descripcion]
    const result = await pool.query(consulta, values)
}

// PUT
export const likePostModel = async ({ id }) => {
    const sqlQuery = {
        text: 'UPDATE posts SET likes = (likes+  1) WHERE id = $1 RETURNING *',
        values: [id]
    }
    const result = await pool.query(sqlQuery)
    return result
}

// DELETE
export const eliminarPostModel = async (id) => {
    const sqlQuery = {
        text: 'DELETE FROM posts WHERE id = $1',
        values: [id]
    }
    const result = await pool.query(sqlQuery)

    return result.rowCount
}