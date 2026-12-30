let express = require("express");
let router = express.Router();
let Controllers = require("../controllers");
router.get('/', (req, res) => {
Controllers.customerControllers.getCustomer(res);
})
router.post('/create', (req, res) => {
console.log(req.body);
Controllers.customerControllers.createCustomer(req.body, res);
})

router.put('/:id', (req, res) => {
Controllers.customerControllers.updateCustomer(req, res)
})
router.delete('/:id', (req, res) => {
Controllers.customerControllers.deleteCustomer(req, res)
})

module.exports = router;