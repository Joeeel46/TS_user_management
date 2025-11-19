import { Request, Response } from "express";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from "../models/User";
import { RequestHandler } from "express";

const generateToken = (id:string) =>{
  return jwt.sign({id}, process.env.JWT_SECRET || 's0m3SuperS3cr3tKey!@#', {
    expiresIn: '7d'
  });
};


export const registerUser: RequestHandler = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if(existingUser) {
      res.status(400).json({ message: 'User already exists' });
      return;
    }

    const hashedPassword = await bcrypt.hash(password,10);
    
    const createdUser = await User.create({ name, email, password: hashedPassword})

    const token = generateToken(createdUser._id.toString());

    res.status(201).json({ user: createdUser,token })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

export const loginUser: RequestHandler = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email })
    if(!user) {
      res.status(400).json({ message: 'Invalid credentials' });
      return;
    }

    const isMatch = await bcrypt.compare(password,user.password)

    if(!isMatch) {
      res.status(400).json({ message: "Invalid credentials" })
      return;
    }
    
    const token = generateToken(user._id.toString())
    res.status(200).json({user,token})
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}