const router = require("express").Router();
const c = require("../controllers/category.controller");

/**
 * @openapi
 * /categories:
 *   post:
 *     summary: Create category
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Category created
 */
router.post("/", c.createCategory);

/**
 * @openapi
 * /categories:
 *   get:
 *     summary: Get all categories (with pagination + search)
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
 *           example: electronics
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", c.getCategories);

router.get("/:id", c.getCategoryById);
router.put("/:id", c.updateCategory);
router.delete("/:id", c.deleteCategory);

module.exports = router;