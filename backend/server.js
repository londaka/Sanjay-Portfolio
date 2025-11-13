import express from "express";
import cors from "cors";
import userRouter from "./src/routes/userRoute.js";
import connectDB from "./src/config/db.js";
import 'dotenv/config';

const app = express();

app.use(cors({
    origin: ['http://localhost:5173', 'https://sanjay-portfolio-git-main-londakas-projects.vercel.app']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB();

app.use("/auth/user", userRouter);

app.get('/', (req, res) => {
    res.send({
        activeStatus: true,
        error: false
    })
})

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
