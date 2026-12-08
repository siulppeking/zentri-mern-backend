const { body, param } = require("express-validator");
const { validateFields } = require("../utils/validator.util");

const createCategoryValidator = [
    body('name')
        .notEmpty()
        .withMessage('Category name is required')
        .isLength({ min: 3 })
        .withMessage('Category name must be at least 3 characters'),

    body('description')
        .notEmpty()
        .withMessage('Category description is required')
        .isLength({ min: 5 })
        .withMessage('Category description must be at least 5 characters'),

    validateFields
]

const categoryIdValidator = [
    param('id')
        .notEmpty()
        .withMessage('Category ID is required')
        .isMongoId()
        .withMessage('Category ID must be a valid Mongo ID'),

    validateFields
]

const updateCategoryValidator = [
    body('name')
        .optional()
        .isLength({ min: 3 })
        .withMessage('Category name must be at least 3 characters'),

    body('description')
        .optional()
        .isLength({ min: 5 })
        .withMessage('Category description must be at least 5 characters'),

    validateFields
]

module.exports = {
    createCategoryValidator,
    categoryIdValidator,
    updateCategoryValidator
}