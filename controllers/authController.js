import validator from 'validator';
import { getDBConnection } from '../db/db.js';
import bcrypt from 'bcryptjs';

export async function registerUser(req, res) {
  let { name, email, username, password } = req.body;

  if (!name || !email || !username || !password) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
  }

  name = name.trim();
  email = email.trim();
  username = username.trim();

  if (!/^[a-zA-Z0-9_-]{1,20}$/.test(username)) {
    return res
      .status(400)
      .json({ error: 'O nome de usuário deve ter de 1 a 20 caracteres, usando letras, números, _ ou -.' });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'Formato de e-mail inválido' });
  }

  try {
    const db = await getDBConnection();

    const existing = await db.get('SELECT id FROM users WHERE email = ? OR username = ?', [email, username]);

    if (existing) {
      return res.status(400).json({ error: 'E-mail ou nome de usuário já está em uso.' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const result = await db.run('INSERT INTO users (name, email, username, password) VALUES (?, ?, ?, ?)', [
      name,
      email,
      username,
      hashed,
    ]);

    req.session.userId = result.lastID;

    res.status(201).json({ message: 'Usuário cadastrado' });
  } catch (err) {
    console.error('Registration error:', err.message);
    res.status(500).json({ error: 'Falha no cadastro. Por favor, tente novamente.' });
  }
}

export async function loginUser(req, res) {
  let { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
  }

  username = username.trim();

  try {
    const db = await getDBConnection();

    const user = await db.get('SELECT * FROM users WHERE username = ?', [username]);

    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    req.session.userId = user.id;
    res.json({ message: 'Logado' });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ error: 'Falha no login. Por favor, tente novamente.' });
  }
}

export async function logoutUser(req, res) {
  req.session.destroy(() => {
    res.json({ message: 'Desconectado' });
  });
}
