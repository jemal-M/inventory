import Item from "../models/Item";
export const CreateItem=async(req,res)=>{
    try {
        const item=await Item.create(req.body);
        res.status(201).json(item);
    } catch (error) {
        res.status(404).json({error:error.message})
    }
}

export const getItems=async(req,res)=>{
    try {
        const items=await Item.find();
        res.json(items);
    } catch (error) {
        console.log(error.message);
        
    }
}

export const getItem=async(req,res)=>{
    try {
        const item=Item.findById(req.params.id);
    if(!item) return res.status(404).json({error:"item not found"});
    res.status(item);
    } catch (error) {
        res.status(500).json({error})
    }
}

export const updateItem=async(req,res)=>{
    try {
        const item=await Item.findByIdAndUpdate(req.params.id,req.body,{new:true});
        if(!item){
            return res.status(404).json({message:"item not found"})
        }
        res.json(item)
    } catch (error) {
        res.status(500).json(error)
    }
}

export const deleteitem=async(req,res)=>{
try {
    const item=await Item.findOneAndDelete(req.params.id)
} catch (error) {
    
}
}