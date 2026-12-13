import express from 'express';
import cors from 'cors';
import commentsRouter from './routers/comments.router.js';

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

app.use('/comments', commentsRouter);

app.listen(port, () => {
  console.log(`Comments service listening on http://localhost:${port}`);
});