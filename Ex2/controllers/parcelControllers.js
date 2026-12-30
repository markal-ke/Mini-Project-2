"use strict";
let Models = require("../models"); // matches index.js
const getParcel = (res) => {
// finds all parcels
Models.Parcel.find({})
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}
const createParcel = (data, res) => {
console.log(data)
new Models.Parcel(data).save()
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}

const updateParcel = (req, res) => {
console.log(req.body)
Models.Parcel.findByIdAndUpdate(req.params.id, req.body, { new:
true })
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}
const deleteParcel = (req, res) => {
Models.Parcel.findByIdAndDelete(req.params.id)
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}

module.exports = {
getParcel, createParcel, updateParcel, deleteParcel
}