import mongoose from "mongoose";
const schema=new mongoose.Schema({
    name:{type:String,required:true},
    sku:{type:String,unique:true,required:true},
    category:String,
unitPrice:{type:Number,default:0},
isActive:{type:Boolean,default:true},
},
{timestamps:true}
);

export default mongoose.model("Item",schema)