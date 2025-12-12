import Fastify from 'fastify';
import cors from '@fastify/cors';
import multipart from '@fastify/multipart';
import fastifyStatic from '@fastify/static';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import apiRoutes from './routes/api';

dotenv.config();

const server = Fastify({
    logger: true
});

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '..', 'uploads');
const coversDir = path.join(uploadsDir, 'covers');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
if (!fs.existsSync(coversDir)) fs.mkdirSync(coversDir, { recursive: true });

// Register plugins
server.register(cors, { origin: true });
server.register(multipart, {
    limits: { fileSize: 50 * 1024 * 1024 } // 50MB max
});

// Serve uploaded files
server.register(fastifyStatic, {
    root: uploadsDir,
    prefix: '/uploads/',
});

// Health check
server.get('/', async () => ({
    status: 'ok',
    message: 'Spotify-Like Music API Running',
    version: '2.0.0'
}));

// API routes
server.register(apiRoutes, { prefix: '/api' });

const start = async () => {
    try {
        const port = parseInt(process.env.PORT || '3000');
        await server.listen({ port, host: '0.0.0.0' });
        console.log(`🎵 Music Server listening on port ${port}`);
    } catch (err) {
        server.log.error(err);
        process.exit(1);
    }
};

start();
