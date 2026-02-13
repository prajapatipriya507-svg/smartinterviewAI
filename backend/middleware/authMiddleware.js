import jwt from "jsonwebtoken";

// Middleware to protect routes
const authMiddleware = (req, res, next) => {
    try {
       // Get token from header
       const authHeader = req.headers.authorization;
       console.log("Auth Header:", req.headers.authorization);
 
       
       if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(401).json({message: "No token, authorization denied"});
       }
 
       // Extract token
       const token = authHeader.split(" ")[1];

       // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("Decoded Token:", decoded);
        // Attach userID to request object
        req.user = { id: decoded.id };

        // Proceed to next middleware or route handler
        next();
    } catch (error) {
       return res.status(401).json({message: "Token is not valid"}); 
    }
};
export default authMiddleware; 