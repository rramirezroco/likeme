import express from 'express';
import cors from 'cors';

import { agregarPost, getPosts } from './posts.js';

const PORT = 3000;

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send('Backend');
});

app.get('/posts', async (req, res) => {
    const posts = await getPosts()
    res.json(posts)
})

app.post('/posts', async (req, res) => {
    const { titulo, url, descripcion } = req.body
    await agregarPost(titulo, url, descripcion)
    res.send('Post agregado con exito')
})


app.listen(PORT, console.log(`🔥 Server on 🔥 http://localhost:${PORT}`));