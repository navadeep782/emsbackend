const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");
const app = express();
dotenv.config();
connectDB()
    .then(() => {
    const PORT = process.env.PORT || 8000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error("DB connection failed:", err);
    process.exit(1);
  });



// app.use(cors());
// app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
    res.send("EMS API Running Fine");
});

const errorHandler = require("./middleware/errorMiddleware");



  
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const employeeRoutes = require("./routes/employeeRoutes");
app.use("/api/employees", employeeRoutes);

app.use(errorHandler);





