// ===============================
// Import Required Modules
// ===============================

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");


// ===============================
// Load Environment Variables
// ===============================

dotenv.config();


// ===============================
// Create Express App
// ===============================

const app = express();


// ===============================
// Middleware
// ===============================

app.use(express.json());
app.use(cors());


// ===============================
// MongoDB Connection
// ===============================

mongoose.connect(process.env.MONGO_URI + "/hms_database")

.then(() => {

    console.log("MongoDB Connected Successfully");

})

.catch((error) => {

    console.log("MongoDB Connection Error:", error);

});


// ===============================
// Patient Schema
// ===============================

const ptSchema = new mongoose.Schema({

    pt_name: {
        type: String,
        required: true
    },

    pt_email: {
        type: String,
        required: true,
        unique: true
    },

    pt_phone: {
        type: String,
        required: true
    },

    pt_age: {
        type: Number
    },

    pt_gender: {
        type: String
    },

    pt_disease: {
        type: String,
        required: true
    },

    pt_doctor: {
        type: String,
        required: true
    },

    pt_admission_date: {
        type: Date,
        default: Date.now
    }

});


// ===============================
// Model
// ===============================

const Patient = mongoose.model("pt_collection", ptSchema);



// ====================================================
// REST API ENDPOINTS
// ====================================================


// Register new patient
app.post("/pt", async (req, res) => {

    try {

        const newPatient = new Patient(req.body);

        const savedPatient = await newPatient.save();

        res.status(201).json(savedPatient);

    }

    catch (error) {

        res.status(400).json({ error: error.message });

    }

});



// Get all patients
app.get("/pt", async (req, res) => {

    try {

        const patients = await Patient.find();

        res.status(200).json(patients);

    }

    catch (error) {

        res.status(500).json({ error: error.message });

    }

});



// Get patient by ID
app.get("/pt/:id", async (req, res) => {

    try {

        const patient = await Patient.findById(req.params.id);

        if (!patient) {

            return res.status(404).json({ message: "Patient not found" });

        }

        res.status(200).json(patient);

    }

    catch (error) {

        res.status(500).json({ error: error.message });

    }

});



// Update patient
app.put("/pt/:id", async (req, res) => {

    try {

        const updatedPatient = await Patient.findByIdAndUpdate(

            req.params.id,
            req.body,
            { new: true }

        );

        res.status(200).json(updatedPatient);

    }

    catch (error) {

        res.status(400).json({ error: error.message });

    }

});



// Delete patient
app.delete("/pt/:id", async (req, res) => {

    try {

        await Patient.findByIdAndDelete(req.params.id);

        res.status(200).json({ message: "Patient deleted successfully" });

    }

    catch (error) {

        res.status(500).json({ error: error.message });

    }

});



// Search patient by name
app.get("/pt/search", async (req, res) => {

    try {

        const name = req.query.name;

        const result = await Patient.find({

            pt_name: { $regex: name, $options: "i" }

        });

        res.status(200).json(result);

    }

    catch (error) {

        res.status(500).json({ error: error.message });

    }

});



// ===============================
// Start Server
// ===============================

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});
