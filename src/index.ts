import { userPagesRouter } from './routes/userPages';
import express from 'express';
import { usersRouter } from './routes/users';
import { authRouter } from './routes/auth';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/users/pages', userPagesRouter);
app.use('/users', usersRouter);
app.use('/auth', authRouter);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
