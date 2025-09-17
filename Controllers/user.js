import { User } from '../Models/User.js';
import bcrypt from "bcrypt";   // ya "bcryptjs"
import jwt from "jsonwebtoken";


export const register = async (req,res) => {
  const {name,email,password} = req.body;
  if(name=="" || email=="" || password=="")
    return res.json({message:"all fields are required"});

  let user = await User.findOne({email});
  if(user)
    return res.json({message:"user already exist.. ! ",success:false});

  const hashPassword = await bcrypt.hash(password,10);
  user = await User.create({name,email,password:hashPassword});
  res.json({message:"User created successfully...!",success:true,user});
} 

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (email == "" || password == "")
    return res.json({ message: "All feilds are required" });

  const user = await User.findOne({ email });

  if (!user) return res.json({ message: "User not exist", success: false });

  const validPass = await bcrypt.compare(password, user.password);

  if (!validPass)
    return res.status(400).json({ message: "Invalide password", success: false });


  const token = jwt.sign({userId:user._id},process.env.JWT,{expiresIn:'1d'})                 // YAHA CHANGES

  res.json({message:`welcome ${user.name}`,token,success:true})

}