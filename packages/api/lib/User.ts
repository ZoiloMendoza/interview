import bcrypt from "bcrypt";
import { UserClass } from './Classes';
import db from './Database';

async function getUser(user_id: number) {
	return db.queryOne<UserClass>('SELECT * FROM user WHERE user_id=?', [user_id]);
}

async function getByEmail(email: string): Promise<UserClass | null> {
	return db.queryOne<UserClass>("SELECT * FROM user WHERE email=?", [email]);
}

async function verifyCredentials(email: string, rawPassword: string): Promise<UserClass | null> {
	const user = await getByEmail(email);
	if (!user) return null;
	const ok = await bcrypt.compare(rawPassword, user.password);
	return ok ? user : null;
}

async function createUser(email: string, rawPassword: string): Promise<number> {
	const hash = await bcrypt.hash(rawPassword, 10);
	const userId = await db.insertOne(
		"INSERT INTO user (email, password) VALUES (?, ?)",
		[email, hash]
	);
	return userId;
}

export default {
	getUser,
	getByEmail,
	verifyCredentials,
	createUser
}