import User from "../models/user.js";

// Update user cartData :/api/cart/update
export const updateCart = async (req,res)=>{
    try {
        const {cartItems}=req.body
        const userId = req.user
        await User.findByIdAndUpdate(userId,{cartItems})
        res.json({success:true, message:"Cart Upadted"})
    } catch (error) {
        console.log(error.message);
        return res.json({success:false,message:error.message})
    }
}