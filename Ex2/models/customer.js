const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const customerSchema = new Schema({
fName: { type: String, trim: true, required: true },
lName: { type: String, trim: true, required: true },
BusinessName : { type: String, trim: true},
PhoneNumber: { type: String, trim: true },
Address: { type: String, trim: true, required: true},
RegularCustomer: { type: Boolean, default: false, required: true},
});
module.exports = mongoose.model("Customer", customerSchema);