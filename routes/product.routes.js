const router = require("express").Router();
const p = require("../controllers/product.controller");

/**
 * @openapi
 * /products:
 *   post:
 *     summary: Create product
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               categoryId:
 *                 type: number
 *     responses:
 *       200:
 *         description: Created
 */
router.post("/", p.createProduct);

/**
 * @openapi
 * /products:
 *   get:
 *     summary: Get all products
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", p.getProducts);

router.get("/:id", p.getProductById);
router.put("/:id", p.updateProduct);
router.delete("/:id", p.deleteProduct);

module.exports = router;