const express = require("express");
const app = express();
const cors = require("cors");



app.use(express.json());
require("dotenv").config();
let dbConnect = require("./dbConnect");

app.use(cors({
  origin: "http://localhost:5173"
}));

let customerRoutes = require('./routes/customerRoutes');
app.use('/api/customer', customerRoutes);
let parcelRoutes = require('./routes/parcelRoutes');
app.use('/api/parcel', parcelRoutes);
let totalamountRoutes = require('./routes/totalamountRoutes');
app.use('/api/totalamount', totalamountRoutes);

app.use(express.json());
app.get("/", (req, res) => {
res.json({ message: "Parcel App Online" });
});

// set port, listen for requests
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
console.log(`Server is running on port ${PORT}.`);
});