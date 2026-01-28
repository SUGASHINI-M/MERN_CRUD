//Import the libraries-express-mongoose-cors
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { Message } = require("@mui/icons-material");

const app = express();
app.use(cors());
app.use(express.json());

//Connect to MongoDB
//"mongodb+srv://SUGASHINI:ym8fCHwOh5Ui4ZIP@cluster0.epgdhkd.mongodb.net/?appName=Cluster0"
// mongoose.connect("mongodb://localhost:27017/testdb")
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log(err));

//Create a model
const Person = mongoose.model("Person", { name: String, age: Number }, "person");

//Read all the peoples
app.get("/", async (req, res) => {
    const people = await Person.find();
    res.json(people);
});
//add new people
app.post("/",async(req,res)=>{
    const newPerson = await Person.create(req.body);
    res.json(newPerson);
});

// Update people
app.put("/:id", async (req, res) => {
    await Person.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Person updated successfully" });
});


//Delete people
app.delete("/:id", async (req, res) => {
    await Person.findByIdAndDelete(req.params.id);
    res.json({ message: "Person deleted successfully" });
});
const PORT = process.env.PORT || 4000;
//Connection
app.listen(PORT, () => {
    console.log("Server is running on port 5000");
});