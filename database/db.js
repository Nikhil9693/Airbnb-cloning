const mongoose = require('mongoose');
const dbURI = 'mongodb://localhost:27017/TouristPlace';

mongoose.connect(dbURI, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true
 })
  .then(() => {
    console.log('Database connection successful');
  })
  .catch((err) => {
    console.error('Database connection error:', err);
  });
