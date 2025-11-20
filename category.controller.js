import Category from "../schemas/category.schema.js";
import { sendResponse } from "../utils/response.js";

class CategoryController {

    async create(req, res, next) {
    try {
        const newCategory = await Category.create(req.body);
        res.status(201).json({
            status: "success",
            data: newCategory
        });
    } catch (error) {
        next(error);
    }
}

    async findAll(_req, res, next) {
        try {
            const categories = await Category.find();
            sendResponse(res, 200, "success", categories);
        } catch (err) {
            next(err);
        }
    }

    async findOne(req, res, next) {
        try {
            const category = await Category.findById(req.params.id);

            if (!category) {
                return sendResponse(res, 404, "not found");
            }

            sendResponse(res, 200, "success", category);
        } catch (err) {
            next(err);
        }
    }

    async update(req, res, next) {
        try {
            const category = await Category.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

            if (!category) {
                return sendResponse(res, 404, "not found");
            }

            sendResponse(res, 200, "success", category);
        } catch (err) {
            next(err);
        }
    }

    async delete(req, res, next) {
        try {
            const category = await Category.findByIdAndDelete(req.params.id);

            if (!category) {
                return sendResponse(res, 404, "not found");
            }

            sendResponse(res, 200, "success", {});
        } catch (err) {
            next(err);
        }
    }
}

export default new CategoryController();
