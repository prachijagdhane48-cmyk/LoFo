const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: ["lost", "found"],
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        color: {
            type: String,
            default: ""
        },

        location: {
            type: String,
            required: true
        },

        date: {
            type: Date,
            required: true
        },

        image: {
            type: String,
            default: ""
        },

        contactName: {
            type: String,
            required: true
        },

        contactEmail: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: ["active", "resolved"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Item", itemSchema);