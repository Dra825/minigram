import express from 'express';
import cors from 'cors';
import postsrouter from './routers/posts.router.js';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use('/uploads', express.static('uploads'));

app.use('/posts', postsrouter);

app.listen(port, () => {
  console.log(`Servicio de posts escuchando en el puerto ${port}`);
});