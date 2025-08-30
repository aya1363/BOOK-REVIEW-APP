import jwt from 'jsonwebtoken';
import {userModel} from '../DB/models/user.model.js';

export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: 'Authorization header missing' });

    const [bearer, token] = authHeader.split(' ');
    if (bearer !== 'Bearer' || !token) return res.status(401).json({ message: 'Invalid token format' });

    const decoded = jwt.verify(token, 'qwertyuiu'); // your JWT secret
    if (!decoded._id) return res.status(403).json({ message: 'Invalid token' });

    // Fetch full user from DB
    const user = await userModel.findById(decoded._id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    req.user = user; // ✅ now req.user._id exists
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token verification failed', error: err.message });
  }
};
