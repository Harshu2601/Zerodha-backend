const mongoose=require("mongoose");

const OrderSchema=require("../schemas/OrderSchema");

const Ordermodel =mongoose.model("order",OrderSchema);

module.exports=Ordermodel;
