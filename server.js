import express from 'express';
import cors from 'cors';
import { plantsArray } from './plantData.js';

// Initialize the Express app
const app = express();
const PORT = 4000;

// --- Data Transformation ---
// Flatten the nested plant data into a single array and add unique IDs and categories.
let currentId = 1;
const allPlants = plantsArray.flatMap(category => 
    category.plants.map(plant => ({
        id: currentId++,
        ...plant,
        // The price is currently a string like "$15", convert it to a number.
        price: parseFloat(plant.cost.replace('$', '')),
        category: category.category
    }))
);

// --- Middleware ---
app.use(cors()); // Allows requests from your React app
app.use(express.json()); // Allows the server to understand JSON

// --- API Endpoints ---

// GET: Endpoint to retrieve all plants
app.get('/api/plants', (req, res) => {
    console.log('Request received for all plants');
    res.json(allPlants);
});

// GET: Endpoint to retrieve a single plant by its ID
app.get('/api/plants/:id', (req, res) => {
    const { id } = req.params;
    const plant = allPlants.find(p => p.id === parseInt(id));

    if (plant) {
        console.log(`Request received for plant ID: ${id}`);
        res.json(plant);
    } else {
        res.status(404).json({ message: 'Plant not found' });
    }
});


// --- Start the Server ---
app.listen(PORT, () => {
    console.log(`🌿 API server is running on http://localhost:${PORT}`);
});