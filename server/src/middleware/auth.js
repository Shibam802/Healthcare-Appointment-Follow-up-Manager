import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
export async function requireAuth(req,res,next){try{const token=req.headers.authorization?.replace('Bearer ','');if(!token)return res.status(401).json({success:false,message:'Authentication required'});const {sub}=jwt.verify(token,process.env.JWT_SECRET||'development-secret');const user=await User.findById(sub);if(!user||!user.active)return res.status(401).json({success:false,message:'Account unavailable'});req.user=user;next()}catch{return res.status(401).json({success:false,message:'Invalid or expired token'})}}
export const requireRole=(...roles)=>(req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({success:false,message:'You do not have permission for this action'});
