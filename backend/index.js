const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const app = express();


//database connection
connectDB();


//middleware
app.use(cors());

app.use(express.json());

app.use("/api/products", productRoutes);


//test route

app.get("/", (req, res) => {
    res.send("API is running");
})




// start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
