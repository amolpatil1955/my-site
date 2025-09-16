import User from "../model/user.js";
import bcrypt from "bcryptjs";

export async function User_register(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }
  // check if user already exists
  const exit_user = await User.findOne({ email });
  if (exit_user) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashpassword = await bcrypt.hash(password, 10);
  const new_User = new User({
    name,
    email,
    password: hashpassword,
  });

  await new_User.save();
  res.status(201).json({ message: "User registered successfully" });
}

export async function login(req, res) {
  const { email, password } = req.body;
    if (!email || !password) {
    return res.status(400).json({ message: "All fields are required" });
    }
     const user = await User.findOne({ email });
    if (!user) {
     return res.status(400).json({ message: "User does not exist" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res
      .status(400)
      .json({ message: "Invalid credentials Mismatch details" });
  }
  res.status(200).json({ message: "Login successful", token: user._id });
}

 export  async function getuser(req,res){

  const { email, password } = req.body;
  const user = User.find((u) => u.email === email && u.password === password);

  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ id: user.id }, "SECRET", { expiresIn: "1h" });

  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email }, // send user info directly
  });
 }

