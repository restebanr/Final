import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import { ObjectId } from "mongodb";
import { getDb } from "./db/mongo";
import { COLLECTION_USERS } from "./utils";



dotenv.config();

export type TokenPayLoad = {
    userId: string
}

const SUPER_SECRET = process.env.SUPER_SECRET;

export const signToken = (userId: string) => {
    const SUPER_SECRET = process.env.SUPER_SECRET;
    if(!SUPER_SECRET) throw new Error("No secret to produce token");
    return jwt.sign({ userId}, SUPER_SECRET!, { expiresIn: "1h"})
}

export const verifyToken = (token: string):TokenPayLoad | null => {
    try {
        return jwt.verify(token, SUPER_SECRET!) as TokenPayLoad
    } catch {
        return null
    }
};

export const getUserFromToken = async(token: string) => {
    const payload = verifyToken(token);
    if(!payload) return null;

    const db = getDb()
    
    // CAMBIAR NOMBRE COLECCION TALVEZ
    return await db.collection(COLLECTION_USERS).findOne({
    _id: new ObjectId(payload.userId)
    });

    
}