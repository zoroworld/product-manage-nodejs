const express = require("express");
const cors = require("cors");
const logger = require("./middleware/logger.middleware");


const app = express();

// middelware
app.use(cors());
app.use(express.json());

// middleware (runs for every request)
app.use(logger);

//swagger
require("./config/swagger")(app);

// routes
app.use("/categories", require("./routes/category.routes"));
app.use("/products", require("./routes/product.routes"));

module.exports = app;