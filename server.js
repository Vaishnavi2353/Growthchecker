const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const multer = require("multer");
const fs = require("fs");
const app = express();

// Auto-create uploads folder if it doesn't exist
if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
    console.log("Created uploads/ folder");
}

app.use(cors({ origin: "*", methods: ["GET","POST","PUT","DELETE"] }));
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function(req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});
const upload = multer({ storage: storage });

mongoose.connect("mongodb+srv://palakdwivedi32519_db_user:12345@cluster0.efz4abr.mongodb.net/?appName=Cluster0")
.then(() => {
    console.log("MongoDB connected successfully");
})
.catch((error) => {
    console.log("Error connecting: ", error);
});

app.get("/", (req, res) => {
    res.send("Server is running..");
});

const stageSchema = new mongoose.Schema({
    description: String,
    date: String,
    file: String
});

const Stage = mongoose.model("Stage", stageSchema);

// POST /add-stage
app.post("/stages", upload.single("file"), async (req, res) => {
    try {
        const { description, date } = req.body;

        if (!description || !date) {
            return res.status(400).json({ message: "Description and date are required" });
        }

        const newStage = new Stage({
            description: description,
            date: date,
            file: req.file ? req.file.filename : ""
        });

        await newStage.save();

        res.json({
            message: "Stage added successfully",
            data: newStage
        });
    } catch (error) {
        console.error("Error in /add-stage:", error);
        res.status(500).json({ message: "Error adding stage", error: error.message });
    }
});

// GET /stages
app.get("/stages", async (req, res) => {
    try {
        const allStages = await Stage.find().sort({ date: 1 });
        res.json(allStages);
    } catch (error) {
        console.error("Error in /stages:", error);
        res.status(500).json({ message: "Error fetching stages" });
    }
});

// DELETE /delete-stage/:id
app.delete("/stages/:id", async (req, res) => {
    try {
        const id = req.params.id;
        await Stage.findByIdAndDelete(id);
        res.json({ message: "Stage deleted successfully" });
    } catch (error) {
        console.error("Error in /delete-stage:", error);
        res.status(500).json({ message: "Error deleting stage" });
    }
});

// PUT /update-stage/:id
app.put("/stages/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const { description, date } = req.body;
        const updatedStage = await Stage.findByIdAndUpdate(
            id,
            { description: description, date: date },
            { new: true }
        );
        res.json({ message: "Stage updated successfully", data: updatedStage });
    } catch (error) {
        console.error("Error in /update-stage:", error);
        res.status(500).json({ message: "Error updating stage" });
    }
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});