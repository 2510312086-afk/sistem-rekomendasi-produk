const express = require("express");
const router = express.Router();
const controller = require("../controllers/ProductController");

router.get("/", controller.showHome);
router.get("/add", controller.showAdd);
router.post("/add", controller.addProduct);
router.get("/ranking", controller.showRanking);
router.get("/about", controller.showAbout);
router.post("/delete/:id", controller.deleteProduct);
router.get("/edit/:id", controller.showEdit); 
router.post("/edit/:id", controller.updateProduct);

module.exports = router;

