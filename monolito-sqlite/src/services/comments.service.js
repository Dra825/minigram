import db from '../database/database.js';

// CREAR COMENTARIO
const createComment = (req, res) => {

    const { postId } = req.params;
    const { comment } = req.body;

    const user = db.prepare(
        'SELECT id FROM users WHERE username = ?'
    ).get(req.cookies.username);

    if (!user) {
        return res.redirect('/auth/login');
    }

    db.prepare(`
        INSERT INTO comments (post_id, user_id, comment)
        VALUES (?, ?, ?)
    `).run(postId, user.id, comment);

    res.redirect('/posts/feed');
};

// LISTAR COMENTARIOS
const listComment = (req, res) => {

    const { postId } = req.params;

    const comments = db.prepare(`
        SELECT
            comments.id,
            comments.comment,
            comments.user_id,
            users.username
        FROM comments
        JOIN users ON comments.user_id = users.id
        WHERE comments.post_id = ?
        ORDER BY comments.created_at ASC
    `).all(postId);

    res.json(comments);
};

// BORRAR COMENTARIO
const deleteComment = (req, res) => {

    const { commentId } = req.params;

    const user = db.prepare(
        'SELECT id FROM users WHERE username = ?'
    ).get(req.cookies.username);

    if (!user) {
        return res.redirect('/auth/login');
    }

    // Solo puede borrar el comentario quien lo escribio
    db.prepare(`
        DELETE FROM comments
        WHERE id = ?
        AND user_id = ?
    `).run(commentId, user.id);

    res.redirect('/posts/feed');
};

export { createComment, listComment, deleteComment };