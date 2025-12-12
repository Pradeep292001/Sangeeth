import { FastifyInstance } from 'fastify';
import { query, isDbConnected } from '../db';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream/promises';

const uploadsDir = path.join(__dirname, '..', '..', 'uploads');

export default async function apiRoutes(fastify: FastifyInstance) {

    // ============== SONGS ==============

    // Get all songs
    fastify.get('/songs', async (request, reply) => {
        if (!isDbConnected()) {
            return reply.code(503).send({ error: 'Database not connected' });
        }
        try {
            const result = await query('SELECT * FROM songs ORDER BY created_at DESC');
            return result.rows;
        } catch (error) {
            fastify.log.error(error);
            return reply.code(500).send({ error: 'Database error' });
        }
    });

    // Upload a song
    fastify.post('/songs', async (request, reply) => {
        if (!isDbConnected()) {
            return reply.code(503).send({ error: 'Database not connected' });
        }

        try {
            const data = await request.file();
            if (!data) {
                return reply.code(400).send({ error: 'No file uploaded' });
            }

            // Get metadata from fields
            const fields = data.fields as any;
            const title = fields.title?.value || 'Unknown Title';
            const artist = fields.artist?.value || 'Unknown Artist';
            const album = fields.album?.value || 'Unknown Album';

            // Generate unique filename
            const ext = path.extname(data.filename);
            const filename = `${uuidv4()}${ext}`;
            const filePath = path.join(uploadsDir, filename);

            // Save file
            await pipeline(data.file, fs.createWriteStream(filePath));

            // Save to database
            const result = await query(
                `INSERT INTO songs (title, artist, album, file_path, cover_url) 
                 VALUES ($1, $2, $3, $4, $5) RETURNING *`,
                [title, artist, album, `/uploads/${filename}`, null]
            );

            return result.rows[0];
        } catch (error) {
            fastify.log.error(error);
            return reply.code(500).send({ error: 'Upload failed' });
        }
    });

    // Delete a song
    fastify.delete('/songs/:id', async (request, reply) => {
        if (!isDbConnected()) {
            return reply.code(503).send({ error: 'Database not connected' });
        }
        const { id } = request.params as { id: string };

        try {
            // Get file path first
            const songResult = await query('SELECT file_path FROM songs WHERE id = $1', [id]);
            if (songResult.rows.length > 0) {
                const filePath = path.join(uploadsDir, '..', songResult.rows[0].file_path);
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            }

            await query('DELETE FROM songs WHERE id = $1', [id]);
            return { success: true };
        } catch (error) {
            fastify.log.error(error);
            return reply.code(500).send({ error: 'Delete failed' });
        }
    });

    // ============== PLAYLISTS ==============

    // Get all playlists
    fastify.get('/playlists', async (request, reply) => {
        if (!isDbConnected()) {
            return reply.code(503).send({ error: 'Database not connected' });
        }
        try {
            const result = await query(`
                SELECT p.*, COUNT(ps.id) as song_count 
                FROM playlists p 
                LEFT JOIN playlist_songs ps ON p.id = ps.playlist_id 
                GROUP BY p.id 
                ORDER BY p.created_at DESC
            `);
            return result.rows;
        } catch (error) {
            fastify.log.error(error);
            return reply.code(500).send({ error: 'Database error' });
        }
    });

    // Create playlist
    fastify.post<{ Body: { name: string; description?: string } }>('/playlists', async (request, reply) => {
        if (!isDbConnected()) {
            return reply.code(503).send({ error: 'Database not connected' });
        }
        const { name, description } = request.body;

        if (!name) {
            return reply.code(400).send({ error: 'Name is required' });
        }

        try {
            const result = await query(
                'INSERT INTO playlists (name, description) VALUES ($1, $2) RETURNING *',
                [name, description || null]
            );
            return result.rows[0];
        } catch (error) {
            fastify.log.error(error);
            return reply.code(500).send({ error: 'Create failed' });
        }
    });

    // Delete playlist
    fastify.delete('/playlists/:id', async (request, reply) => {
        if (!isDbConnected()) {
            return reply.code(503).send({ error: 'Database not connected' });
        }
        const { id } = request.params as { id: string };

        try {
            await query('DELETE FROM playlists WHERE id = $1', [id]);
            return { success: true };
        } catch (error) {
            fastify.log.error(error);
            return reply.code(500).send({ error: 'Delete failed' });
        }
    });

    // Get playlist songs
    fastify.get('/playlists/:id/songs', async (request, reply) => {
        if (!isDbConnected()) {
            return reply.code(503).send({ error: 'Database not connected' });
        }
        const { id } = request.params as { id: string };

        try {
            const result = await query(`
                SELECT s.*, ps.position 
                FROM songs s 
                JOIN playlist_songs ps ON s.id = ps.song_id 
                WHERE ps.playlist_id = $1 
                ORDER BY ps.position ASC
            `, [id]);
            return result.rows;
        } catch (error) {
            fastify.log.error(error);
            return reply.code(500).send({ error: 'Database error' });
        }
    });

    // Add song to playlist
    fastify.post<{ Body: { song_id: number } }>('/playlists/:id/songs', async (request, reply) => {
        if (!isDbConnected()) {
            return reply.code(503).send({ error: 'Database not connected' });
        }
        const { id } = request.params as { id: string };
        const { song_id } = request.body;

        try {
            // Get next position
            const posResult = await query(
                'SELECT COALESCE(MAX(position), 0) + 1 as next_pos FROM playlist_songs WHERE playlist_id = $1',
                [id]
            );
            const nextPos = posResult.rows[0].next_pos;

            const result = await query(
                'INSERT INTO playlist_songs (playlist_id, song_id, position) VALUES ($1, $2, $3) RETURNING *',
                [id, song_id, nextPos]
            );
            return result.rows[0];
        } catch (error) {
            fastify.log.error(error);
            return reply.code(500).send({ error: 'Add failed' });
        }
    });

    // Remove song from playlist
    fastify.delete('/playlists/:playlistId/songs/:songId', async (request, reply) => {
        if (!isDbConnected()) {
            return reply.code(503).send({ error: 'Database not connected' });
        }
        const { playlistId, songId } = request.params as { playlistId: string; songId: string };

        try {
            await query(
                'DELETE FROM playlist_songs WHERE playlist_id = $1 AND song_id = $2',
                [playlistId, songId]
            );
            return { success: true };
        } catch (error) {
            fastify.log.error(error);
            return reply.code(500).send({ error: 'Remove failed' });
        }
    });
}
