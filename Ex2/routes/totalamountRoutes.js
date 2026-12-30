let express = require("express");
let router = express.Router();
let Controllers = require("../controllers");
router.get('/', (req, res) => {
Controllers.totalAmountControllers.getTotalAmount(res);
})
router.post('/create', (req, res) => {
Controllers.totalAmountControllers.createTotalAmount(req.body, res);
})

router.put('/:id', (req, res) => {
Controllers.totalAmountControllers.updateTotalAmount(req, res)
})
router.delete('/:id', (req, res) => {
Controllers.totalAmountControllers.deleteTotalAmount(req, res)
})

module.exports = router;