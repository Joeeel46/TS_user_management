import express from 'express';
import { getAllUsers, deleteUser, updateUser } from '../controllers/userController';
import { protect, adminOnly } from '../middleware/authMiddleware';
import { updateProfileImage } from '../controllers/userController';

const router = express.Router();

router.get('/',protect, adminOnly, getAllUsers);
router.delete('/:id',protect,adminOnly,deleteUser);
router.put('/:id',protect,adminOnly,updateUser);

export default router;