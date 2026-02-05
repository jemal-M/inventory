import mongoose from "mongoose";
const StockMovementSchema=new mongoose.Schema({
    item:{type:mongoose.Schema.Types.ObjectId,ref:"Item",required:true},
    type:{type:String,enum:["IN","OUT","ADJUSTMENT"],required:true},
    quantity:{type:Number,required:true},
    reason:{String},

},
{timestamps:true}
);
export default mongoose.model("StockMovement",StockMovementSchema)