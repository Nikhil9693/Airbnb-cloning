const mongoose = require('mongoose');
const initData=require('./data.js')
const db= require('../database/db'); // Ensure this path is correct
const Tourist = require('../model/schema'); // Ensure this path is correct

const initDB = async () => {
    await Tourist.deleteMany({}); // Clear existing data
    await Tourist.insertMany(initData.data);// Insert initial data is key data.
    console.log('Database initialized with initial data');
};

// Call the initDB function to initialize the database
initDB();

module.exports = initDB; // Export the initDB function for use in other files
