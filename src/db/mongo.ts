import { Db, MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

let client: MongoClient;
let dB: Db;

// CAMBIAR NOMBRE DB
const dbName = "PruebaFinal";

export const connectToMongoDB = async () => {
    try{
        const mongoUrl = process.env.MONGO_URL;
        if(mongoUrl){
            client = new MongoClient(mongoUrl);
            await client.connect();
            dB = client.db(dbName);
            console.log("Conectado al mondongo!");
        } else {
            throw new Error("MONGO_URL no está definida");
        }
    }
    catch(err){
        console.log("Error del mondongo : ", err)
    }
};

export const getDb = ():Db => dB;