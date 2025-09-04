const express = require("express");
const path = require("path")
const app = express();

const {connectMongoDb} = require("./connections");
connectMongoDb("mongodb://localhost:27017/Shor-url").then(()=>console.log("Connected to MongoDB"));
const Port = 8001;

const urlRoute = require("./routes/Url");
const URL = require("./models/url");

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

const staticRoute = require("./routes/staticRouter");

app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.use("/url", urlRoute);
app.use("/", staticRoute)

app.listen(Port, ()=> console.log("server is Started at", Port));