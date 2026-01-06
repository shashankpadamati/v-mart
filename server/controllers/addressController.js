import Address from "../models/Address.js"


//Add address :/api/address/add
export const addAddress = async (req,res)=>{
    try {
        const {address} =req.body
        const userId = req.user; // userId is set by authUser middleware
        await Address.create({...address,userId})
        return res.json({success:true,message:"Address added"})
    } catch (error) {
        console.log(error.message);
        return res.json({success:false, message:error.message})
    }
}

//get address:/api/address/get
export const getAdress = async (req,res)=>{
    try {
       const userId=req.user
       const addresses=await Address.find({userId})
       return res.json({success:true,addresses})

    } catch (error) {
       console.log(error.message);
       return res.json({success:false, message:error.message})
    }
}