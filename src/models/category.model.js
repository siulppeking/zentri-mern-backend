const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: true,
    },
    description: {
        type: String,
        required: true,
    }
}, { timestamps: true, versionKey: false });

const Category = mongoose.model('categories', categorySchema);

module.exports = Category;