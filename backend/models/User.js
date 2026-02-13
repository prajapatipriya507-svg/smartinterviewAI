import mongoose from "mongoose";
 
const userSchema = new mongoose.Schema(
{ 
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true, //for no duplicate emails
    },
    password: {
        type: String,
        required: true,
    }
},
{timestamps: true} //to know when user was created or updated
);

export default mongoose.model("User", userSchema); 