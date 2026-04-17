// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Donor = require('./Models/Donor'); // Your schema from above

const app = express();
app.use(express.json());
app.use(cors()); // Allows your HTML page to request data from this server

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/bloodbank_db')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB...', err));

// API Route to GET all donors
app.get('/api/donors', async (req, res) => {
    try {
        const donors = await Donor.find();
        res.json(donors);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// API Route to ADD a new donor
app.post('/api/donors', async (req, res) => {
    const newDonor = new Donor(req.body);
    try {
        const savedDonor = await newDonor.save();
        res.status(201).json(savedDonor);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.listen(3000, () => console.log('Server running on port 3000'));