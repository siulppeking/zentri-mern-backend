const Category = require("../models/category.model");

const findAllCategories = async (req, res) => {
    try {
        const categories = await Category.find().sort({ createdAt: -1 });

        const categoriesResponse = categories.map(category => ({
            id: category._id,
            name: category.name,
            description: category.description
        }));
        res.status(200).json(categoriesResponse);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;

        const existingCategory = await Category.findOne({ name });
        if (existingCategory) {
            return res.status(409).json({ message: 'Category with this name already exists' });
        }

        const category = new Category({ name, description });
        await category.save();

        const categoryResponse = {
            id: category._id,
            name: category.name,
            description: category.description
        };
        res.status(201).json(categoryResponse);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const findCategoryById = async (req, res) => {
    try {
        const id = req.params.id;

        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: 'Category not found, please check the category ID' });
        }

        const categoryResponse = {
            id: category._id,
            name: category.name,
            description: category.description
        };
        res.status(200).json(categoryResponse);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateCategory = async (req, res) => {
    try {
        const id = req.params.id;
        const { name, description } = req.body;

        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: 'Category not found, please check the category ID' });
        }

        // Check if the new name already exists in another category
        const existingCategory = await Category.findOne({ name, _id: { $ne: id } });
        if (existingCategory) {
            return res.status(409).json({ message: 'Another category with this name already exists' });
        }

        category.name = name;
        category.description = description;
        await category.save();

        const categoryResponse = {
            id: category._id,
            name: category.name,
            description: category.description
        };
        res.status(200).json(categoryResponse);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteCategory = async (req, res) => {
    try {
        const id = req.params.id;

        const category = await Category.findById(id);
        if (!category) {
            return res.status(404).json({ message: 'Category not found, please check the category ID' });
        }

        await Category.deleteOne({ _id: id });

        res.status(200).json({ message: 'Category deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    findAllCategories,
    createCategory,
    findCategoryById,
    updateCategory,
    deleteCategory
};
