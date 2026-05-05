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
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Created
 */

router.post("/", c.createCategory);
/**
 * @openapi
 * /categories:
 *   get:
 *     summary: Get all categories
 *     responses:
 *       200:
 *         description: Success
 */
router.get("/", c.getCategories);
router.get("/", c.getCategories);
router.get("/:id", c.getCategoryById);
router.put("/:id", c.updateCategory);
router.delete("/:id", c.deleteCategory);

module.exports = router;