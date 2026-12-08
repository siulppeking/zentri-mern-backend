const express = require("express");
const { findAllCategories, createCategory, findCategoryById, updateCategory, deleteCategory } = require("../controllers/category.controller");
const authMiddleware = require("../middleware/auth.middleware");
const { createCategoryValidator, categoryIdValidator, updateCategoryValidator } = require("../validators/category.validator");

const categoryRouter = express.Router();


categoryRouter.use(authMiddleware);

categoryRouter.get("/", findAllCategories);
categoryRouter.post("/", createCategoryValidator, createCategory);
categoryRouter.get("/:id", categoryIdValidator, findCategoryById);
categoryRouter.put("/:id", categoryIdValidator, updateCategoryValidator, updateCategory);
categoryRouter.delete("/:id", categoryIdValidator, deleteCategory);

module.exports = categoryRouter;