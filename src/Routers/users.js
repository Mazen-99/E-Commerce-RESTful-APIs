const express = require("express")
const router = express.Router()
const userController = require("../Controllers/users")
const auth = require("../Middleware/auth")
const admin = require("../Middleware/admin")
const upload = require("../Middleware/upload")

// Register New User
router.post('/register', upload.uploadAvatar.single('avatar') ,userController.register)

// Login
router.post('/login', userController.login)

// Get All Users (Admin Only)
router.get('/allusers',auth , admin, userController.getAllUsers) 

// User Profile
router.get('/profile',auth , userController.profile)

// Update User Profile
router.put('/profile',auth , upload.uploadAvatar.single('avatar'), userController.updateProfile)

// Delete User Profile
router.delete('/profile',auth , userController.deleteProfileByUser)

// Delete User Profile (Admin Only)
router.delete('/profile/:id',auth , admin, userController.deleteProfileByAdmin) 

module.exports = router