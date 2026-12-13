import multer from 'multer';
import {randomUUID} from 'crypto';
import path from 'path';
import jwt from 'jsonwebtoken';

export const secretKey = 'patata';

export const isAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    console.log('Authorization Header:', authHeader); 
    const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    jwt.verify(token, secretKey, (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid token' });
        }
        console.log('Token data:', user);
        req.user = user;
        next();
    });
  }
 export const addUserToLocals = (req, res, next) => {
    const username = req.cookies.username;
    if (username) {
      res.locals.username = username;
    }
    next();

}

