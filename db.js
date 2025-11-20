import { connect } from 'mongoose';
import { config } from 'dotenv';
config();

export async function connectDB(){
    try {
        await connect(String(process.env.MONGO_URI));
        console.log('Database is connected')
    } catch (error) {
        console.log(`Error is on connecting to the database: ${error}`);
    }
}