const express = require('express');
const router = express.Router();
const controller = require('../controllers/mainController');

router.get('/items', controller.getAll);
router.get('/items/:id', controller.getById);
router.post('/items', controller.create);
router.put('/items/:id', controller.update);
router.delete('/items/:id', controller.remove);

module.exports = router;