import { Request, Response } from "express";
import User from '../models/User';
import { IUser } from '../models/User';
import cloudinary from "../utils/cloudinary";

interface AuthenticatedRequest extends Request {
  user?: IUser;
}

export const getAllUsers = async (req: Request, res: Response) => {
  const search = req.query.search as string;
  const query = search ? {
    $or: [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
    ],
  } : {};
  const users = await User.find(query).select('-password');
  res.json(users);
}

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return
  }
  res.json({ message: 'User deleted' });
}

export const updateUser = async (req: Request, res: Response): Promise<void> => {
  const { name, email, role } = req.body;
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return
  }

  user.name = name || user.name;
  user.email = email || user.email;
  user.role = role || user.role;

  await user.save();
  res.json(user);
};

export const updateProfileImage = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.user?.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return
    }

    if (!req.file) {
      res.status(400).json({ message: 'No file uploaded' });
      return
    }

    const streamUpload = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'user-profiles' },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        stream.end(req.file!.buffer);
      });

    const result: any = await streamUpload();

    user.profileImage = result.secure_url;
    await user.save();

    res.json({ message: 'Profile image updated', profileImage: user.profileImage });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Cloudinary upload failed' });
  }

};