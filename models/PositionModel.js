const mongoose=require("mongoose");

const PositionSchema=require("../schemas/PositionSchema");

const Positionmodel = mongoose.model("position",PositionSchema);

module.exports=Positionmodel;