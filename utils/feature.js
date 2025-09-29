import jwt from 'jsonwebtoken';

export const generateCookie = (user, res, statusCode = 200, message) => {
    // Generate JWT token
    const token = jwt.sign(
        { _id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "10m" }  // optional: token expiry
    );

    console.log(token);

    // Send cookie + response
    res.status(statusCode).cookie("token", token, {
        httpOnly: true,
        maxAge: 10 * 60 * 1000, // 10 minutes
        sameSite: process.env.NODE_ENV === "Development" ? "lax" : "none",
        secure: process.env.NODE_ENV === "Development" ? false : true,
    }).json({
        success: true,
        message,
        token   // optional: send token in JSON too
    });
};
