const express = require("express");

const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/trans', require('./routes/transactionRoutes'));

app.get('/test-protected',require("./middleware/authMiddleware"),(req,res)=>{
  res.send("Route Is Protected");
});

app.get("/",(req,res)=>{
  res.send("IEMS API is working");
});


app.listen(process.env.PORT,()=>{
console.log("server is running...");
});