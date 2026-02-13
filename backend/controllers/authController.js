import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// Register a new user
export const registerUser = async (req, res) => {
    try{

     console.log(req.body);
     
    const {name, email, password} = req.body; 
    // Check if user already exists
    const userExists = await User.findOne({ email });
    if(userExists){
        return res.status(400).json({message: "User already exists"});
    } 
   
    // Hash password
    const salt = await bcrypt.genSalt(10); //password is hashed with 10 rounds of salt
    const hashedPassword = await bcrypt.hash(password, salt);

    //Create and save user
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });

    // Return success response
    res.status(201).json({
        message: "User registered successfully",
        userId: user._id,
    });
    } catch(error){
        res.status(500).json({message: "Server error"});

    }
};

// Login user
export const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body; //destructuring email and password from req.body

        //Check if user exists
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message: "Invalid credentials"});
        }
 
        //Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({message: "Invalid credentials"});
        }
        //Generate JWT token
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "7d"}
        );
        //Return success response with token
        res.status(200).json({
            messages:"Login successful",
            token, 
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}