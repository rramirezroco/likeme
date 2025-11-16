import { Router } from "express";
import { agregarPost, getPosts, likePost, eliminarPost } from "../src/controllers/postsController.js"

const router = Router()

router.get('/posts', getPosts)
router.post('/posts', agregarPost)
router.put('/posts/like/:id', likePost)
router.delete('/posts/:id', eliminarPost)

export default router