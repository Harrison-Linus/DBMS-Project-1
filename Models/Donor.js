// models/Donor.js
const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    bloodGroup: { type: String, required: true }, // e.g., "O+", "A-", "B+"
    age: { type: Number, required: true },
    contact: { type: String, required: true },
    location: { type: String, required: true }
});

module.exports = mongoose.model('Donor', donorSchema);