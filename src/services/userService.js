const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const genarateToken = (user) => {
  try {
    if (!user) {
      throw new Error("User information is required to generate token");
    }
    const payload = {
      username: user.name,
      email: user.email,
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
    return token;
  } catch (err) {
    throw new Error("Failed to generate token");
  }
};

const verifyToken = (user) => {
  try {
    if (!user) {
      throw new Error("User information is required to verify token");
    }

    const decoded = jwt.verify(user.token, process.env.JWT_SECRET);
    return decoded;
  } catch (err) {
    throw new Error("Invalid token");
  }
};
