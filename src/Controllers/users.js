const userSchema = require("../Schemas/users")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

exports.register = async (req, res) => {
    try {
        let user = new userSchema(req.body)

        if (req.file) {
            user.avatar = `${req.protocol}://${req.get("host")}/uploads/avatars/${req.file.filename}`
        }

        const hashedPassword = await bcrypt.hash(user.password, 10)
        user.password = hashedPassword

        let createdUser = await user.save()

        res.json({ User: createdUser, Message: "User Added Successfully" })
    }
    catch (err) {
        res.status(400).json({ Message: "Failed Registration", Error: err })
    }
}

exports.login = async (req, res) => {
    try {
        let user = await userSchema.findOne({
            $or: [
                { email: req.body.email },
                { phone: req.body.phone }
            ]
        })
        if (!user) {
            return res.status(404).json({ Message: "Invalid Email or Phone Number or Password" })
        }
        let passwordCheck = await user.comparePassword(req.body.password)
        if (passwordCheck === false) {
            return res.status(404).json({ Message: "Invalid Email or Phone Number or Password" })
        }
        const token = jwt.sign({ _id: user.id, name: user.name, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })
        res.status(200).json({ Message: "Login Successfully", User: { name: user.name, email: user.email, phone: user.phone, avatar: user.avatar ,role: user.role }, Token: token })
    }
    catch (err) {
        res.status(400).json({ Message: "User Not Found", Error: err })
    }
}

exports.getAllUsers = async (req, res) => {
    try {
        let users = await userSchema.find().select("-password")
        res.json({ Users: users })
    }
    catch (err) {
        res.status(400).json({ Message: "Users Not Found", Error: err })
    }
}

exports.profile = async (req, res) => {
    try {
        let user = await userSchema.findOne({ _id: req.user._id }).select("-password")
        if (!user) {
            res.status(404).json({ Message: "User Not Found" })
        }
        res.json({ Message: 'Done', User: user })
    }
    catch (err) {
        res.status(400).json({ Message: "Error Getting Profile!!", Error: err })
    }
}

exports.updateProfile = async (req, res) => {
    try {
        let user = await userSchema.findById(req.user._id)
        if (!user) {
            return res.status(404).json({ Message: "User not found" })
        }

        if (req.body.email && req.body.email !== user.email) {
            let existingUser = await userSchema.findOne({ email: req.body.email })
            if (existingUser) {
                return res.status(400).json({ Message: "Email already in use" })
            }
            user.email = req.body.email
        }

        if (req.body.name) user.name = req.body.name
        if (req.body.email) user.email = req.body.email
        if (req.body.phone) user.phone = req.body.phone
        if (req.body.avatar) user.avatar = req.body.avatar

        if (req.body.password) {
            user.password = await bcrypt.hash(req.body.password, 10)
        }

        let updatedUser = await user.save()

        res.json({
            Message: "Profile Updated Successfully",
            User: {
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                phone: updatedUser.phone,
                avatar: updatedUser.avatar,
                role: updatedUser.role
            }
        })
    }
    catch (err) {
        res.status(400).json({ Message: "Error Updating Profile!!", Error: err })
    }
}

exports.deleteProfileByUser = async (req, res) => {
    try {
        let deletedUser = await userSchema.findByIdAndDelete(req.user._id)
        if (!deletedUser) {
            return res.status(404).json({ Message: "User Not Found" })
        }
        res.json({ Message: "Your account has been deleted successfully" })
    }
    catch (err) {
        res.status(400).json({ Message: "Error Deleting Profile!!", Error: err })
    }
}

exports.deleteProfileByAdmin = async (req, res) => {
    try {
        let deletedUser = await userSchema.findByIdAndDelete(req.params.id)
        if (!deletedUser) {
            return res.status(404).json({ Message: "User Not Found" })
        }
        res.json({ Message: "Profile Deleted Successfully" })
    }
    catch (err) {
        res.status(400).json({ Message: "Error Deleting Profile!!", Error: err })
    }
}