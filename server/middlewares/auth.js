import jwt from "jsonwebtoken";

const userAuth = async (req, res, next) => {
   

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.json({
            success: false,
            message: "No authorized Lossgin",
        });
    }

    try {
        const token = authHeader.split(" ")[1];

        const tokenDecoded = jwt.verify(token, process.env.JWT_SECRET);

        if (tokenDecoded.id) {
            req.userId = tokenDecoded.id;
            next();
        } else {
            return res.json({
                success: false,
                message: "Invalid token",
            });
        }
    } catch (error) {
        console.log("JWT Error:", error);
        res.json({
            success: false,
            message: error.message,
        });
    }
};

export default userAuth;
