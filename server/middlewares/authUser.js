import jwt from "jsonwebtoken";


const authUser =async (req,res,next)=>{
    const {token}=req.cookies;

    if(!token){
        return res.json({success:false,messgae:"Not Authorized"})
    }

    try {
        const tokenDecode = jwt.verify(token,process.env.JWT_SECRET)
        if(tokenDecode.id){
            req.user = tokenDecode.id;
        }
        else{
            return res.json({success:false,messgae:"Not Authorized"})
        }
        next();

    } catch (error) {
        console.log(error.messgae)
        return res.json({success:false,message:error.message})
    }
}

export default authUser;