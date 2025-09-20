const mongoose = require('mongoose');
const touristSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        type: String,
    
        default: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpg9iWoK7-_kRW0wBkQZqUhR6AopaJYXR61A&s',
        set:(v)=> v==="" ? 'https://images.saymedia-content.com/.image/ar_4:3%2Cc_fill%2Ccs_srgb%2Cfl_progressive%2Cq_auto:eco%2Cw_1200/MTc4NDMxNTcyNTA3MTc0NTA5/goa-is-a-very-famous-place-goa-this-state-culture-is-very-beautiful-goa-is-a-religious-center-and-also-a-scenic-spot.jpg' : v,
        required: true
    },  
    price:{
        type: Number,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    country:{
        type: String,
        required: true
    },
})

const Tourist = mongoose.model('Tourist', touristSchema);


// Example usage: Create a new tourist place and save to the database
// const newPlace = new Tourist({
//     title: 'Eiffel Tower',
//     description: 'A wrought-iron lattice tower in Paris, France.',
//     image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpg9iWoK7-_kRW0wBkQZqUhR6AopaJYXR61A&s',
//     price: 25,
//     location: 'Paris',
//     country: 'France'
// });
// newPlace.save()
//     .then(() => console.log('New tourist place added'))
//     .catch((err) => console.error('Error adding tourist place:', err));  
module.exports = Tourist;