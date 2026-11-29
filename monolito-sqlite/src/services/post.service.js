import db from '../database/database.js';


const createPost = (req, res) => {
  if (!req.file) {
    return res.status(400).send('Selecciona una imagen');
  }

  const { caption } = req.body;
  const username = req.cookies.username;

  //consultamos el user_id del usuario que esta creando el post
  const user = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  const userId = user.id;
  //ahora guardamos el post en la base de datos
  const insertPost = db.prepare('INSERT INTO posts (user_id, caption, image_filename) VALUES (?, ?, ?)');
  insertPost.run(userId, caption, req.file.filename);

  res.send('Post creado correctamente');
};

const createPost2 = (req, res) => {
  res.render('posts/create-post')
};

// Para eliminar un post
const eliminarPost = (req, res) => {

  const { id } = req.params;
  const username = req.cookies.username;

  const user = db.prepare(
    'SELECT id FROM users WHERE username = ?'
  ).get(username);

  if (!user) {
    return res.status(401).send('Usuario no encontrado');
  }

  const post = db.prepare(
    'SELECT * FROM posts WHERE id = ?'
  ).get(id);

  if (!post) {
    return res.status(404).send('Post no encontrado');
  }

  // Comprobar que el post pertenece al usuario
  if (post.user_id !== user.id) {
    return res.status(403).send('No puedes borrar este post');
  }

  // Borrar likes
  db.prepare(
    'DELETE FROM likes WHERE post_id = ?'
  ).run(id);

  // Borrar comentarios
  db.prepare(
    'DELETE FROM comments WHERE post_id = ?'
  ).run(id);

  // Borrar post
  db.prepare(
    'DELETE FROM posts WHERE id = ?'
  ).run(id);

  res.redirect('/posts/feed');
};

const feed = (req, res) => {
  const posts = db.prepare(`
      SELECT posts.id, posts.caption, posts.image_filename, users.username
      FROM posts
      INNER JOIN users ON posts.user_id = users.id
      ORDER BY posts.id DESC LIMIT 20
   `).all();

  res.render('posts/feed', { posts });
};

export { createPost, eliminarPost, feed, createPost2 }