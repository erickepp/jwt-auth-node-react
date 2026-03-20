const fs = require('fs').promises
const bcrypt = require('bcrypt');

const me = async (req, res) => {
    try {
        const data = await fs.readFile('data.json', 'utf-8');
        const users = JSON.parse(data);
        const foundUser = users.find(u => u.id === req.auth.sub);
        delete foundUser.hashedPassword;
        res.json({ message: 'Acceso permitido', user: foundUser });
    } catch (error) {
        return res.status(500).json({ error: 'Error al leer los datos del usuario' });
    }
};

const registerUser = async (req, res) => {
    const { username, password } = req.body;
    const role = 'user';

    try {
        const data = await fs.readFile('data.json', 'utf-8');
        const users = data.trim() ? JSON.parse(data) : [];
        const id = users.length + 1;
        const hashedPassword = await bcrypt.hash(password, 10);
        users.push({ id, role, username, hashedPassword });

        await fs.writeFile('data.json', JSON.stringify(users, null, 2));
        res.json({ message: `Usuario ${username} creado exitosamente!` });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar el usuario' });
    }
};

module.exports = { me, registerUser };
