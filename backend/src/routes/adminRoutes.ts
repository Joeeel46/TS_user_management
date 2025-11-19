import express from "express";
import { protect } from "../middleware/authMiddleware";
import { updateUserByAdmin, createUserByAdmin } from "../controllers/adminController";
import { adminOnly } from "../middleware/authMiddleware";
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/adminController';

const router = express.Router();

router.use(protect);

router.get('/users', getUsers);
router.get('/users/:id', getUserById);
router.post('/users', createUser);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.put('/user/:id', protect, adminOnly, updateUserByAdmin);
router.post('/user', protect, adminOnly, createUserByAdmin);


export default router;