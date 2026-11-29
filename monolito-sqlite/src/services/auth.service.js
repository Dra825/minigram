//Aqui implentaremos la logica de nuestras funciones
import bcrypt from 'bcrypt';
import db from '../database/database.js';


export const logout = (req, res) => {
    res.clearCookie('username');
    res.redirect('/auth/login');
};

export const register = async (req, res) => {
    const { username, email, password } = req.body;
    
    // hashear contraseña
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const checkUser = db.prepare('SELECT * FROM users WHERE username = ? OR email = ?').get(username, email);
    if (checkUser) {
        return res.status(400).send('El usuario o email ya esta en la base de datos');
    }
    //Guardar el usuario en la base de datos
    const insertUser = db.prepare('INSERT INTO users (username, email, password) VALUES (?, ?, ?)');
    insertUser.run(username, email, hashedPassword);

    //Cookie de sesion 
    res.cookie('username', username, { maxAge: 900000, httpOnly: true });

    res.send('<p>Bien registrado</p><form action="/" method="get"><button type="submit">Volver al inicio</button></form>');
    console.log(`Username: ${username}, Email: ${email}, Password: ${password}`);
    

    
};

export const login = (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);

  if (user && bcrypt.compareSync(password, user.password)) {
     res.cookie('username', username, { maxAge: 900000, httpOnly: true });
     res.send('<p>Logeado correctamente</p><form action="/" method="get"><button type="submit">Volver al inicio</button></form>');
  } else {
    res.send('Credenciales incorrectas');
  }

};


