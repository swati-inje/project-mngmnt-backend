const express = require("express");
const router = express.Router();

const productController = require("./controllers/productController");
const categoryController = require("./controllers/categoryController");
const reportController = require("./controllers/reportController");

//
// ================= PRODUCT ROUTES =================
//
router.get("/products", productController.getProducts);
router.post("/products", productController.addProduct);
router.put("/products/:id", productController.updateProduct);
router.delete("/products/:id", productController.deleteProduct);

//
// ================= CATEGORY ROUTES =================
//
router.get("/categories", categoryController.getAllCategories);
router.post("/categories", categoryController.createCategory);
router.put("/categories/:id", categoryController.updateCategory);
router.delete("/categories/:id", categoryController.deleteCategory);

//
// ================= REPORT ROUTES =================
//
router.post("/reports", reportController.createReport);
router.get("/reports", reportController.getAllReports);
router.get("/reports/my", reportController.getMyReports);
router.get("/reports/:id", reportController.getReportById);
router.put("/reports/:id", reportController.updateReportStatus);
router.delete("/reports/:id", reportController.deleteReport);

module.exports = router;