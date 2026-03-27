import { Router, Request, Response } from 'express';
import { ReviewRequest, ReviewResponse, FixRequest, FixResponse } from 'shared';
import { mockReview, mockFix } from '../services/anthropic';

const router = Router();

router.post('/review', async (req: Request, res: Response) => {
  const data = req.body as ReviewRequest;
  const result = await mockReview(data);
  res.json(result);
});

router.post('/fix', async (req: Request, res: Response) => {
  const data = req.body as FixRequest;
  const result = await mockFix(data);
  res.json(result);
});

export default router;
