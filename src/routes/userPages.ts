import { Router } from 'express';
import { query } from '../db';
import { parsePage, pageInfo } from '../utils/pagination';

export const userPagesRouter = Router();

userPagesRouter.get('/', async (req, res) => {
  const options = parsePage(req.query.page, req.query.pageSize);
  if (!options) {
    res.status(400).json({ error: 'Expected page 1–1000000 and pageSize 1–100' });
    return;
  }

  const { page, pageSize, offset } = options;
  try {
    const [count] = await query<{ total: number }>('SELECT COUNT(*) AS total FROM users');
    const items = await query<{ id: number; username: string }>(
      'SELECT id, username FROM users ORDER BY id LIMIT ? OFFSET ?',
      [pageSize, offset]
    );
    if (!items.length) {
      res.json([]);
      return;
    }
    res.json({ items, pagination: pageInfo(page, pageSize, Number(count.total)) });
  } catch {
    res.status(500).json({ error: 'Failed to load user page' });
  }
});
