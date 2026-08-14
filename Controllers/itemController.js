const Item = require("../models/Item");
const { calculateMatchScore } = require("../utils/matcher");


// Create item
const createItem = async (req, res) => {
    try {
        const {
            type,
            title,
            category,
            description,
            color,
            location,
            date,
            contactName,
            contactEmail
        } = req.body;

        const item = await Item.create({
            type,
            title,
            category,
            description,
            color,
            location,
            date,
            contactName,
            contactEmail,
            image: req.file ? `/uploads/${req.file.filename}` : ""
        });

        res.status(201).json({
            success: true,
            message: "Item reported successfully",
            item
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to create item"
        });
    }
};


// Get all items
const getItems = async (req, res) => {
    try {
        const { type, search } = req.query;

        const filter = {};

        if (type && type !== "all") {
            filter.type = type;
        }

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } },
                { category: { $regex: search, $options: "i" } }
            ];
        }

        const items = await Item.find(filter)
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: items.length,
            items
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch items"
        });
    }
};


// Get single item
const getItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Item not found"
            });
        }

        res.json({
            success: true,
            item
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch item"
        });
    }
};


// Get potential matches
const getMatches = async (req, res) => {
    try {
        const lostItem = await Item.findById(req.params.id);

        if (!lostItem) {
            return res.status(404).json({
                success: false,
                message: "Lost item not found"
            });
        }

        const foundItems = await Item.find({
            type: "found",
            status: "active"
        });

        const matches = foundItems
            .map(foundItem => {
                const result = calculateMatchScore(
                    lostItem,
                    foundItem
                );

                return {
                    item: foundItem,
                    score: result.score,
                    reasons: result.reasons
                };
            })
            .filter(match => match.score >= 30)
            .sort((a, b) => b.score - a.score);

        res.json({
            success: true,
            matches
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to find matches"
        });
    }
};


module.exports = {
    createItem,
    getItems,
    getItem,
    getMatches
};
