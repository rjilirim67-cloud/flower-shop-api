
const Flower = require('../Models/flower');

// CREATE FLOWER
exports.createFlower = async (req, res) => {
    try {
        const flower = new Flower(req.body);

        await flower.save();

        res.status(201).json({
            message: 'Flower added successfully',
            flower
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// GET ALL FLOWERS
exports.getAllFlowers = async (req, res) => {
    try {
        const flowers = await Flower.find();

        res.status(200).json(flowers);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET FLOWER BY ID
exports.getFlowerById = async (req, res) => {
    try {
        const flower = await Flower.findById(req.params.id);

        if (!flower) {
            return res.status(404).json({
                message: 'Flower not found'
            });
        }

        res.status(200).json(flower);

    } catch (error) {
        res.status(400).json({
            message: 'Invalid flower ID'
        });
    }
};


// UPDATE FLOWER
exports.updateFlower = async (req, res) => {
    try {
        const flower = await Flower.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!flower) {
            return res.status(404).json({
                message: 'Flower not found'
            });
        }

        res.status(200).json({
            message: 'Flower updated successfully',
            flower
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// DELETE FLOWER
exports.deleteFlower = async (req, res) => {
    try {
        const flower = await Flower.findByIdAndDelete(
            req.params.id
        );

        if (!flower) {
            return res.status(404).json({
                message: 'Flower not found'
            });
        }

        res.status(200).json({
            message: 'Flower deleted successfully'
        });

    } catch (error) {
        res.status(400).json({
            message: 'Invalid flower ID'
        });
    }
};
