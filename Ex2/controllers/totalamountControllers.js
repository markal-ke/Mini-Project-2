"use strict";
let Models = require("../models");
const getTotalAmount = (res) => {
Models.TotalAmount.find({})
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}
const createTotalAmount = (data, res) => {
console.log(data)
new Models.TotalAmount(data).save()
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}
module.exports = {
getTotalAmount, createTotalAmount
}