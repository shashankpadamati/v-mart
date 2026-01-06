import jwt from "jsonwebtoken";

//seller login api endpoint:/api/seller/sellerLogin
export const sellerLogin = async(req,res)=>{
    const {email,password}=req.body;

    try {
        if(email===process.env.SELLER_EMAIL && password===process.env.SELLER_PASSWORD){
            const token=jwt.sign({email},process.env.JWT_SECRET)

            res.cookie("sellerToken",token,{
            httpOnly: true,//prevent javascript to access cookie
            secure: process.env.NODE_ENV === "production",//use set secure cookies in production
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",//csrf protection
            maxAge: 7*24*60*60*1000
        });

        return res.json({success:true,message:"Logged in"})
        }
    } catch (error) {
        console.log(error.message);
        return res.json({success:false,message:error.message})
    }
}

//check for isSellerAuth:/api/seller/is-auth
export const isSellerAuth = async (req,res)=>{
    try {
        return res.json({success:true})
    } catch (error) {
        return res.json({success:false,message:error.message})
    }
}

//logout api :/api/seller/logout
export const sellerLogout = async (req,res)=>{
    try {
        res.clearCookie('sellerToken',{
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict"
        })
        return res.json({success:true, message:"Logged Out"})
    } catch (error) {
        console.log(error.message);
        return res.json({success:false,message:error.message})
    }
}