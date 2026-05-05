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
 *             required:
 *               - name
 *               - price
 *               - categoryId
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               categoryId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Product created
 */
router.post("/", p.createProduct);

/**
 * @openapi
 * /products:
 *   get:
 *     summary: Get all products (pagination + search + filter)
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           example: iphone
 *       - in: query
 *         name: categoryId
 *         schema:
 *           type: integer
 *           example: 2
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", p.getProducts);

router.get("/:id", p.getProductById);
router.put("/:id", p.updateProduct);
router.delete("/:id", p.deleteProduct);

module.exports = router;