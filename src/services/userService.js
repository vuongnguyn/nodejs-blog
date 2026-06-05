const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();

const genarateToken = async (user) => {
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
    return {
        token,
        username: user.name,
        email: user.email,
    }
  } catch (err) {
    console.error("Error generating token:", err);
  }
};
