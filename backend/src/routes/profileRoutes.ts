import { Router, Request, Response } from 'express';
import { protect } from '../middleware/authMiddleware';
import { IUser } from '../models/User';
import wrapAsync from '../utils/wrapAsync';

interface AuthenticatedRequest extends Request {
  user?: IUser;
}

const router = Router();

router.get('/profile', wrapAsync(protect), (req: AuthenticatedRequest, res: Response) => {
  res.json(req.user);
});

export default router;
