import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { addUserToLocals } from './middlewares/auth.js';
import authrouter from './routers/auth.router.js';

const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', './src/views');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(addUserToLocals);

app.use('/auth', authrouter);

app.listen(port, () => {
  console.log(`Auth escuchando en el puerto ${port}`);
});