
const signup = async (req,res) => {
    try {
        const {name,email,password} = req.body;

        if(!name || !email || !password) return res.status(400).json({
            success:true, message:`All fields are required`
        })

        const existingUser = await user.findOne({email})
            if(existingUser)  return res.status(400).json({
            success:true, message:`User Already registered !`
        })

        const encryptedPassword = bcrypt.hash(password,10);

        const newUser = await user.create({name,email,password:encryptedPassword});

        return res.status(201).json({
            success:true, 
            message:`Hey ${newUser.name} Your Account Created Successfully....`,
            newUser
        })

        
    } catch (error) {
        console.log(`Facing Issue on SignUp Controller`,error.message);
        return res.status(500).json({
            success:false, message:`Internal Server Error...!`
        })
    }
}

modules.exports = {signup};