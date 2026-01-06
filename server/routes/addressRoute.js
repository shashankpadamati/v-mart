import express from "express"
import authUser from "../middlewares/authUser.js"
import { addAddress, getAdress } from "../controllers/addressController.js"

const addressRouter=express.Router()

addressRouter.post('/add',authUser,addAddress)
addressRouter.get('/get',authUser,getAdress)

export default addressRouter