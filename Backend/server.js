const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express")
const cors = require("cors")

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const groupRoutes = require("./routes/groupRoutes");

const errormiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware")

const app = express()

const allowedorigins = ["http://localhost:5173", "https://split-sync-delta.vercel.app"
]

const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null, true)
        }
        if(allowedorigins.includes(origin)){
            callback(null, true);
        }
        else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-type", "Authorization"]
    
}


app.use(cors(corsOptions))

app.use(express.json())



app.use(limiter)
app.use("/api/users", userRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/groups", groupRoutes)

app.use(errormiddleware)

app.listen(5001,()=>{
    console.log("Server is running on port 5001")
    console.log("Running")
})