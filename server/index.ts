import express from 'express';
import cors from 'cors';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

type Award = { id: string; name: string; date: string; season: string; club: string; type: 'team' | 'individual'; description: string; source: string };
const app = express();
const dataPath = (file: string) => join(process.cwd(), 'server', 'data', file);
async function load<T>(file: string): Promise<T> { return JSON.parse(await readFile(dataPath(file), 'utf8')) as T; }
app.use(cors());
app.use(express.json());
app.get('/api/timeline', async (_req, res) => res.json(await load('timeline.json')));
app.get('/api/awards', async (req, res) => {
  const awards = await load<Award[]>('awards.json');
  const { type, year, club } = req.query;
  res.json(awards.filter((a) => (!type || a.type === type) && (!year || a.date.includes(String(year)) || a.season.includes(String(year))) && (!club || a.club.toLowerCase().includes(String(club).toLowerCase()))));
});
app.get('/api/trophies', async (_req, res) => res.json(await load('trophies.json')));
app.get('/api/videos', async (_req, res) => res.json(await load('videos.json')));
app.get('/api/interviews', async (_req, res) => res.json(await load('interviews.json')));
app.get('/api/search', async (req, res) => {
  const q = String(req.query.q ?? '').trim().toLowerCase();
  if (!q) return res.json([]);
  const [timeline, awards, trophies, videos, interviews] = await Promise.all([load<any[]>('timeline.json'), load<any[]>('awards.json'), load<any[]>('trophies.json'), load<any[]>('videos.json'), load<any[]>('interviews.json')]);
  const groups = [{ type: 'timeline', items: timeline }, { type: 'award', items: awards }, { type: 'trophy', items: trophies }, { type: 'video', items: videos }, { type: 'interview', items: interviews }];
  return res.json(groups.flatMap((g) => g.items.filter((item) => JSON.stringify(item).toLowerCase().includes(q)).map((item) => ({ type: g.type, ...item }))));
});
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.listen(3000, () => console.log('Messi: The Journey API → http://localhost:3000'));
