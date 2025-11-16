import { agregarPostModel, eliminarPostModel, getPostsModel, likePostModel } from '../models/postsModel.js'

export const getPosts = async (req, res) => {
    try {
        const posts = await getPostsModel()
        res.json(posts)
    } catch (error) {
        res.status(500).send(error)
    }
}

export const agregarPost = async (req, res) => {
    try {
        const { titulo, url, descripcion } = req.body
        await agregarPostModel(titulo, url, descripcion)
        res.send('Post agregado con exito')
    } catch (error) {
        res.status(500).send(error)
    }
}

export const likePost = async (req, res) => {
    try {
        const { id } = req.params
        await likePostModel({ id })
        return res.status(201).json('Se actualizo con exito')
    } catch (error) {
        res.status(500).send(error)
    }
}

export const eliminarPost = async (req, res) => {
    try {
        const { id } = req.params
        const posts = await eliminarPostModel(id)
        if (posts === 0) {
            return res.status(404).json({ error: 'Posts not found' })
        }
        return res.json('Post eliminado')
    } catch (error) {
        res.status(500).send(error)
    }
}