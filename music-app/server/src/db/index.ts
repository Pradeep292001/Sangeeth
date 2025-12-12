import { Pool, QueryResult } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

let pool: Pool | null = null;
let dbConnected = false;

const initializePool = async () => {
    if (!process.env.DATABASE_URL) {
        console.warn('⚠️  DATABASE_URL not set. Database features disabled.');
        return;
    }

    try {
        pool = new Pool({
            connectionString: process.env.DATABASE_URL,
        });
        await pool.query('SELECT 1');
        dbConnected = true;
        console.log('✅ Database connected');
    } catch (error) {
        console.warn('⚠️  Database connection failed. Playlist features disabled.');
        console.warn('   Run PostgreSQL and set DATABASE_URL in .env');
        pool = null;
    }
};

initializePool();

export const query = async (text: string, params?: any[]): Promise<QueryResult> => {
    if (!pool) {
        throw new Error('Database not connected');
    }
    return pool.query(text, params);
};

export const isDbConnected = () => dbConnected;
