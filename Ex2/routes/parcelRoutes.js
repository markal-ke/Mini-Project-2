let express = require("express");
let router = express.Router();
let Controllers = require("../controllers");
router.get('/', (req, res) => {
Controllers.parcelControllers.getParcel(res);
})
router.post('/create', (req, res) => {
Controllers.parcelControllers.createParcel(req.body, res);
})
router.put('/:id', (req, res) => {
Controllers.parcelControllers.updateParcel(req, res)
})
router.delete('/:id', (req, res) => {
Controllers.parcelControllers.deleteParcel(req, res)
})

module.exports = router;