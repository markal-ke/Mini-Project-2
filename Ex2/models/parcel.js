const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const parcelSchema = new Schema({
customerID: { type: mongoose.Schema.Types.ObjectId, ref: "Customer" },
Date: { type: Date, default: Date.now },
ParcelAmount: { type: Number, required: true },


});
module.exports = mongoose.model("Parcel", parcelSchema);