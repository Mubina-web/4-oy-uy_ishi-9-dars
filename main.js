import express from "express";
import { config } from "dotenv";
config();
import { connectDB } from "./config/db.js";
import categoryRouter from "./routers/category.route.js";
import notFound from "./middlewares/notFound.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

await connectDB(); 
app.use("/category", categoryRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
