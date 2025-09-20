const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
// const dotenv = require('dotenv');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
const db = require('./database/db');
const Tourist = require('./model/schema');
// const index = require('./init/index.js'); // Ensure this path is correct
const initData = require('./init/data.js'); // Ensure this path is correct
const { touristsSchema } = require('./schema.js'); // Ensure this path is correct

// Middleware to parse JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method')); // for patch and delete requests. Override with the X-HTTP-Method-Override header in the request
app.engine('ejs', ejsMate); // Use ejsMate for EJS templating


// Middleware to serve static files
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs'); // Set EJS as the view engine
app.set('views', path.join(__dirname, 'views')); // Set the views directory



const touristRouter = require('./routes/touristRouter'); // Ensure this path is correct
app.use('/tourists', touristRouter); // Use the touristRouter for all routes starting with '/tourists'


app.get('/', (req, res) => {
  res.send('This is first major project on EJS');
});


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
