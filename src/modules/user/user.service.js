import jwt from 'jsonwebtoken'
import { userModel } from '../../DB/models/user.model.js'


export const register = async(req, res, next) => {
    try {
        const {userName, email, password} =req.body
        const existUser = await userModel.findOne({ email})
        if (existUser && !existUser.confirmEmail ) {
            res.status(409).json({
                message:'User already exists ❌'
            })
        }
            const user = await userModel.create({
                userName,
                email,
                password,
                confirmEmail: Date.now()
                
            })
            res.status(201).json({ message: 'user registered successfully✅', user })
        
        
    } catch (error) {
        if (error.code === 11000) {
        return res.status(409).json({ message: 'email exist'})
        }
        next(error)
    }
}

export const login  = async(req, res, next) => {
    try {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })
        if (!user) {
            res.status(401).json({ message: 'not registered account ' })
        }
        if (!password) {
            res.status(401).json({ message: 'password is required ' })
        }

        const access_token = jwt.sign(
        { _id: user._id},
        "qwertyuiu",
        { expiresIn: "1h" }
        );
        const refresh_token = jwt.sign(
        { _id: user._id},
        "qwertyuiuqwr5ui",
            { expiresIn: "1y" })
        
        res.json({message:'login successfully ',credentials:{access_token,refresh_token}})
        
        
    } catch (error) {
        next(error)
    }
}

