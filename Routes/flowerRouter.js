
const express = require('express');
const router = express.Router();

const authMiddleware = require('../Middleware/authMiddleware');

const {
    createFlower,
    getAllFlowers,
    getFlowerById,
    updateFlower,
    deleteFlower
} = require('../Controllers/flowerController');

// Protect all flower routes
router.use(authMiddleware);

router.post('/', createFlower);
router.get('/', getAllFlowers);
router.get('/:id', getFlowerById);
router.put('/:id', updateFlower);
router.delete('/:id', deleteFlower);

module.exports = router;
