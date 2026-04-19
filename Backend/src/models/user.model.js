import mongoose from "mongoose";
import bcrypt from "bcryptjs";


const userSchema = new mongoose.Schema({
    email: {type:String, required:true, unique:true},
    contact: {type:String, required:false},
    password:{
        type:String, 
        // If googleId exists we don't have need of password otherwise its required
        required: function(){
            return !this.googleId;
        }
    },
    fullname: {type:String, required:true},
    role:{
        type:String,
        enum:["buyer", "seller"],
        default:"buyer"
    },
    googleId: {type: String}
})

userSchema.pre("save", async function (){
    if(!this.isModified("password")) return;

    const hash = await bcrypt.hash(this.password, 10);
    this.password = hash;
})

userSchema.methods.comparePassword = async function (password){
    return await bcrypt.compare(password, this.password);
}

// console.log("this is compare",comparePassword)
/**
 * email:12387609
 * contact: "test"
 * password: shfnfjg
 * fullName: "I"
 */
// The above data is wrong acc to Schema, So to provide the data acc. to the Schema requirements. To avoid this kind of wrong data acceptence here we have to put Schema into validations => npm i express-validator

const userModel = mongoose.model("user", userSchema)
export default userModel;