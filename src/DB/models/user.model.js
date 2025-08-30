import mongoose from "mongoose";

const userSchema = new mongoose.Schema({


    userName: {
        type: String,
        required:true
    },

    email:
    {
        type: String,
        required: true,
        unique:true
    },
    password:
    {
        type: String,
        required: true,
    },
    confirmEmail:
        { type: Date },
}, {
    timestamps: true
})
export const userModel = mongoose.models.User || mongoose.model('User', userSchema)
userModel.syncIndexes()
