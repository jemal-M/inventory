import mongoose from "mongoose";
import StockMovement from "../models/StockMovement";
export  const  calculateStock=async(itemId)=>{
    const movements=await StockMovement.find({item:itemId});
    return movements.reduce((total,movment)=>{
if(movment.type=="IN"){
    return total+movment.quantity;
}
if(movment.type=="OUT"){
    return total-movment.quantity;
}
return total+movment.quantity;
    },
    0
);
}