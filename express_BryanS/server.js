
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Club = require('./models/club');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Log requests
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});

// Get all golf clubs
app.get('/api', async (req, res) => {
    try {
        const clubs = await Club.find();
        console.log(`Retrieved ${clubs.length} clubs`);
        res.json(clubs);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Unable to retrieve clubs' });
    }
});

// Get clubs
app.get('/api/clubs', async (req, res) => {
    try {
        const filter = {};
        if (req.query.type) {
            filter.type = req.query.type;
        }
        if (req.query.brand) {
            filter.brand = req.query.brand;
        }
        if (req.query.search) {
            filter.name = {
                $regex: req.query.search,
                $options: 'i'
            };
        }
        const clubs = await Club.find(filter);
        res.json(clubs);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Unable to retrieve clubs' });
    }
});


// Get a single club
app.get('/api/clubs/:id', async (req, res) => {
    try {
        const club = await Club.findById(req.params.id);
        if (!club) {
            return res.status(404).json({ error: 'Club not found' });
        }
        res.json(club);
    } catch (error) {
        console.log(error);
        res.status(400).json({ error: 'Invalid club ID' });
    }
});

// Add a new club
app.post('/api/clubs', async (req, res) => {
    try {
        const newClub = new Club({
            name: req.body.name,
            type: req.body.type,
            brand: req.body.brand,
            loft: req.body.loft,
            distance: req.body.distance,
            notes: req.body.notes
        });
        const savedClub = await newClub.save();
        res.status(201).json(savedClub);
    } catch (error) {
        console.log(error);
        res.status(400).json({ error: 'Unable to add club' });
    }
});

// Edit an existing club
app.put('/api/clubs/:id', async (req, res) => {
    try {
        const updatedClub = await Club.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!updatedClub) {
            return res.status(404).json({ error: 'Club not found' });
        }
        res.json(updatedClub);
    } catch (error) {
        console.log(error);
        res.status(400).json({ error: 'Unable to update club' });
    }
});

// Delete a club
app.delete('/api/clubs/:id', async (req, res) => {
    try {
        const deletedClub = await Club.findByIdAndDelete(req.params.id);
        if (!deletedClub) {
            return res.status(404).json({ error: 'Club not found' });
        }
        res.json({ message: 'Club deleted successfully' });
    } catch (error) {
        console.log(error);
        res.status(400).json({ error: 'Unable to delete club' });
    }
});

// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(error => {
        console.log('MongoDB connection error:', error);
    });
