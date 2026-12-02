const User = require("../models/user")
const bcrpyt = require("bcrypt")

const loginUser = async(req,res)=>{
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});
        if(!email){
            return res.status(400).json({
                success:false,
                message:"No email Exist"
            })
        }

        const validpassword = await bcrpyt.compare(password, user.password)
        
        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"Password Incorrect"
            })
            
        }

        res.status(200).json({
            success:true,
            message:"Login Successfull",
            user:({
                id:user._id,
                name:user.name,
                email:user.email,
                password:user.password
            })
        })

    }catch(error){
        console.log(Response.data.user)
    }
}
const registerUser = async(req, res) =>{
    try{
        const { name, email, password} = req.body

        /* if(!name || !email || !password ){
            return res.status(400).json({
                success:false,
                message:"Every feild required"
            })
        }
         */
        const existinguser = await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"User already exist"
            })
        }

        const hashedpassword = await bcrpyt.hash(password,10)

        const data = new User({
            name,
            email,
            password: hashedpassword
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){

        if (error.message === validationError){
            res.status(409).json({
                success: false,
                message: error.message
            })
        }
        if(error.code == 11000){
            res.status(409).json({
                success: false,
                message: "Email already exists"
            })
        }

        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}

const getusers = async(req, res)=>{
    try{
        const users = await User.find().select("-password")
        res.status(200).json({
            success: true,
            message: "User fetched correctly",
            data: users
        })
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
    }

module.exports = {registerUser, loginUser,getusers}