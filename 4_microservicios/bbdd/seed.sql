-- 1) Usuarios
INSERT INTO users (username, email, password, avatar_filename)
VALUES
    ('ana',   'ana@minigram.com',   '$2b$10$futM4Ad.ptzfwnaKUVBC2OqFqO4wQM4MGiTGheL3nNSp7An8vhGlG', 'AbsoluteRadiance.webp'),
    ('luis',  'luis@minigram.com',  '$2b$10$futM4Ad.ptzfwnaKUVBC2OqFqO4wQM4MGiTGheL3nNSp7An8vhGlG', '5.png'),
    ('marta', 'marta@minigram.com', '$2b$10$futM4Ad.ptzfwnaKUVBC2OqFqO4wQM4MGiTGheL3nNSp7An8vhGlG', 'B_Mosscreep.webp'),
    ('pedro', 'pedro@minigram.com', '$2b$10$futM4Ad.ptzfwnaKUVBC2OqFqO4wQM4MGiTGheL3nNSp7An8vhGlG', 'B_Fungoon.webp')
ON CONFLICT (username) DO UPDATE SET password = EXCLUDED.password;

-- 2) Posts
INSERT INTO posts (user_id, caption, image_filename)
SELECT u.id, v.caption, v.image_filename
FROM (
    VALUES
        ('ana',   'Primer día con mi cámara nueva', '1.png'),
        ('luis',  'Un paseo por la montaña',       '2.png'),
        ('marta', 'Café y buenos libros',          '3.png'),
        ('pedro', 'Atardecer en la playa',         '4.png')
) AS v(username, caption, image_filename)
JOIN users u ON u.username = v.username
WHERE NOT EXISTS (
    SELECT 1 FROM posts p WHERE p.caption = v.caption
);

-- 3) Comentarios
INSERT INTO comments (post_id, user_id, content)
SELECT p.id, u.id, v.content
FROM (
    VALUES
        ('Primer día con mi cámara nueva', 'luis',  '¡Qué buena foto!'),
        ('Un paseo por la montaña',        'marta', 'Ese paisaje es increíble.'),
        ('Café y buenos libros',           'ana',   'Me encanta ese libro.'),
        ('Primer día con mi cámara nueva', 'pedro', 'El atardecer se ve genial.')
) AS v(caption, username, content)
JOIN posts p ON p.caption = v.caption
JOIN users u ON u.username = v.username
WHERE NOT EXISTS (  
    SELECT 1 FROM comments c
    WHERE c.post_id = p.id
      AND c.user_id = u.id
      AND c.content = v.content
);

-- 4) Likes
INSERT INTO likes (post_id, user_id)
SELECT p.id, u.id
FROM (
    VALUES
        ('Primer día con mi cámara nueva', 'luis'),
        ('Primer día con mi cámara nueva', 'marta'),
        ('Un paseo por la montaña',        'ana'),
        ('Café y buenos libros',           'pedro')
) AS v(caption, username)
JOIN posts p ON p.caption = v.caption
JOIN users u ON u.username = v.username
ON CONFLICT (post_id, user_id) DO NOTHING;