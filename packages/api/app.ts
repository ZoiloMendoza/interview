import cors from "cors";
import express, { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { Config, User } from "./lib";
import { UserClass } from './lib/Classes';
import { validateLogin, validateSignup } from "./middleware/validateUser";

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'secret_test';

const signToken = (userId: number) => {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '1h' });
}

app.post("/login", validateLogin, async (req: Request & { input: UserClass }, res: Response) => {
    try {
        const { email, password } = req.input;

        const user = await User.verifyCredentials(email, password);
        if (!user) return res.status(401).json(["Credenciales inválidas"]);

        const token = signToken(user.user_id);
        res.json({ token });
    } catch (err) {
        console.error("POST /login", err);
        res.status(500).json(["Error del servidor"]);
    }
});

app.post("/signup", validateSignup, async (req: Request & { input: UserClass }, res) => {
    try {
        const { email, password } = req.input;

        const existing = await User.getByEmail(email);
        if (existing) return res.status(409).json(["El email ya está registrado"]);

        const userId = await User.createUser(email, password);
        const token = signToken(userId);
        res.status(201).json({ token, user: { id: userId, email } });
    } catch (err) {
        console.error("POST /signup", err);
        res.status(500).json(["Error del servidor"]);
    }
});


const PORT = Config.ports.api || 9801;
app.listen(PORT, async () => {
    console.log(`Escuchando en el Puerto: ${PORT}`);
});

/**
 * - Configurar express
 * - Usar el port en Config.ts
 * - Usa el lib/User para hacer todo el manejo de datos de usuarios
 * 	- Se agrego un ejemplo de como funciona la lib de Database
 */