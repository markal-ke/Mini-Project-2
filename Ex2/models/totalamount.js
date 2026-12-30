const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const TotalAmountSchema = new Schema({
TAiD: { type: mongoose.Schema.Types.ObjectId, ref: "TotalAmount" },
date: { type: Date, default: Date.now },
totalamount: { type: Number, default: 0 },
},

);
module.exports = mongoose.model("TotalAmount", TotalAmountSchema);
