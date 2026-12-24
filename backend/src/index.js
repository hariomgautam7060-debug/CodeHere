


require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

const main = require("./config/db");

const authrouter = require("./route/userauth");
const problemrouter = require("./route/problemcreator");
const submissionrouter = require("./route/submissionroute");
const chatrouter = require("./route/chatroute");

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(
    cors({
        origin: (origin, callback) => {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error("Not allowed by CORS"));
        },
        credentials: true
    })
);

app.use(express.json());
app.get("/", (req, res) => {
    res.status(200).json({
        message: "CodeHere Backend is running!"
    });
});
app.use(cookieParser());

app.use("/user", authrouter);
app.use("/problem", problemrouter);
app.use("/submission", submissionrouter);
app.use("/chat", chatrouter);
app.use("/editorial", require("./route/editorialroutes"));

const initializeconnection = async () => {
    try {
        await main();

        console.log("MongoDB connected successfully");

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (err) {
        console.error("Server initialization failed:", err);
        process.exit(1);
    }
};

initializeconnection();
