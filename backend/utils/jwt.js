import "dotenv/config";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "100m";

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from .env");
}

// Creates a signed token that expires after a set time.
export const signToken = (payload) =>
  jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

// Returns the token's data, or throws if it is invalid or expired.
export const verifyToken = (token) => jwt.verify(token, JWT_SECRET);