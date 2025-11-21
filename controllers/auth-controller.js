const User = require("../models/user-model.js");
const bcrypt = require("bcryptjs");

//Home Page Logic

const home = async(req, res) => {
    try {
        res.status(200).send("Hello World!");
    } catch (error){
        console.log(error);
    }
};


//Register Page Logic



const register = async (req, res) => {
  try {
    console.log("Request body:", req.body);

    const { username, email, phone, password } = req.body;

    if (!username || !email || !phone || !password) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ msg: "Email already exists!" });
    }

    // hash the password
    const newUser = await User.create({ username, email, phone, password });
    res.status(201).json({ 
    msg: "Registration successful", 
    token: await newUser.generateToken(),
    userID: newUser._id.toString(),
  });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Internal Server Error" });
    next(error);
  }
};

// User Login Logic

const login = async(req, res) => {
  try {
    const {email, password} = req.body;

    const userExist = await User.findOne({ email });
    console.log("User Exist" , userExist);

    if(!userExist){
      return res.status(400).json({message:"Invalid Credentials"});
    }

    // const user = await bcrypt.compare(password, userExist.password);
    const user = await userExist.comparePassword(password);


    if(user){
      res.status(200).json({ 
      msg: "Login successful", 
      token: await userExist.generateToken(),
      userID: userExist._id.toString(),
      });
    }else{
      res.status(401).json({message: "Invalid Email or password"});
    }

  } catch (error) {
    console.log(error)
    //res.status(500).json("Internal server error");
    next(error); 
  }
}



module.exports = {home, register, login};