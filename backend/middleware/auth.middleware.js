import User from "../models/user.model.js";
import { verifyToken } from "../utils/jwt.js";

// Loads the active user named by a valid bearer token.
export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ message: "Authentication required. Please login." });
    }

    const decoded = verifyToken(authHeader.split(" ")[1]);

    // Reload the account so an old token cannot bypass changes.
    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({ message: "User no longer exists." });
    }

    if (!user.isActive) {
      return res.status(401).json({ message: "User account is inactive." });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
};