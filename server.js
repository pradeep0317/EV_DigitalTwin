const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let vehicleState = {
    vehicleOn: false,
    headlight: false,
    indicator: "off"
};

// API to get data
app.get('/data', (req, res) => {
    res.json(vehicleState);
});

// API to update data
app.post('/update', (req, res) => {
    vehicleState = { ...vehicleState, ...req.body };
    res.json({ message: "Updated", vehicleState });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
