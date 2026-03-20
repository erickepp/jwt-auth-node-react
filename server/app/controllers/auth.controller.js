const fs = require('fs').promises;
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const login = async (req, res) => {
    const { username, password } = req.body;

    try {
        const data = await fs.readFile('data.json', 'utf-8');
        const users = data.trim() ? JSON.parse(data) : [];
        const user = users.find(u => u.username === username);

        if (!user) {
            return res.status(400).json({ error: 'Usuario no encontrado' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.hashedPassword);
        if (!isPasswordValid) {
            return res.status(400).json({ error: 'Contraseña incorrecta' });
        }

        const token = jwt.sign(
            { sub: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1m' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            path: '/'
        });

        res.json({ message: 'Autenticación exitosa' });
    } catch (error) {
        res.status(500).json({ error: 'Error al autenticar el usuario' });
    }
};

const logout = (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        path: '/'
    });

    res.json({ message: 'Cierre de sesión exitoso' });
};

const check = (req, res) => {
    res.json({ authenticated: true });
};

module.exports = { login, logout, check };
