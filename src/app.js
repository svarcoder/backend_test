const express = require("express");
const cookieParser = require("cookie-parser"); 
const dotenv = require("dotenv");
dotenv.config();

const { handle404Error, handleGlobalError, } = require("./middlewares");
const { v1Routes } = require("./routes/v1");
const { cors } = require("./config");
const path = require("path");
const { db } = require("./config/db");
const app = express();

app.use(cors)
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(cookieParser());

app.use("/api/v1", v1Routes);

app.get("/", (req, res) => {
  res.send("API is working!");
});

app.get("/testdb", async (req, res) => {
  try {
     console.log("DB SUCCESS:", );
    const result = await db.query("SELECT NOW()");
    console.log("DB SUCCESS:", result.rows[0]); // <--- MUST PRINT IN TERMINAL
    res.json({ message: "DB Connected", time: result });
  } catch (err) {
    console.log("🔥 DB ERROR:", err); // <--- SHOULD PRINT ERROR
    res.status(500).json({ error: "Internal server error" });
  }
});

app.use(handle404Error);
app.use(handleGlobalError);


module.exports = { app };
