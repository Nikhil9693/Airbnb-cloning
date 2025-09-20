const express = require('express');
const router = express.Router();
const Tourist = require('../model/schema'); // Ensure this path is correct
const { touristsSchema } = require('../schema');


// Index route to list all tourist places
router.get('/', async (req, res) => {
    const allTouristPlaces = await Tourist.find();
    res.render('listening/index.ejs', { tourist: allTouristPlaces });
    console.log(allTouristPlaces);
})

// new route to show the form for adding a new tourist place
router.get('/new', (req, res) => {
    res.render('listening/new.ejs');
});

// Route to show the form for adding a new tourist place
router.get("/:id",async (req, res) => {
    let {id}= req.params;
    const tourist = await Tourist.findById(id);
    if (!tourist) {
        return res.status(404).send('Tourist place not found');
    }
    res.render('listening/show.ejs', { tourist });
});


// Create route to add a new tourist place
router.post('/', async (req, res,next) => {
  
    
    const { title, description, image, price, location, country } = req.body;
    const newTouristPlace = new Tourist({
        title,
        description,
        image,
        price,
        location,
        country
    });
    
    try {
        await newTouristPlace.save();
        console.log('New tourist place added successfully');
        res.redirect('/tourists'); // Redirect to the index route after adding a new tourist place
    } catch (error) {
        next(error); // Pass the error to the error handling middleware
        // If you want to handle the error here instead, you can do:
        console.error('Error adding tourist place:', error);
        res.status(500).send('Internal Server Error');
    }
});

// Edit route to show the form for editing a tourist place
router.get('/:id/edit', async (req, res) => {
    const { id } = req.params;
    const tourist = await Tourist.findById(id);
    if (!tourist) {
        return res.status(404).send('Tourist place not found');
    }
    res.render('listening/edit.ejs', { tourist });
});


// Update route to save changes to a tourist place
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { title, description, image, price, location, country } = req.body;

    try {
        const updatedTouristPlace = await Tourist.findByIdAndUpdate(id, {
            title,
            description,
            image,
            price,
            location,
            country
        }, { new: true });

        if (!updatedTouristPlace) {
            return res.status(404).send('Tourist place not found');
        }

        console.log('Tourist place updated successfully');
        res.redirect(`/tourists/${id}`); // Redirect to the show route after updating
    } catch (error) {
        console.error('Error updating tourist place:', error);
        res.status(500).send('Internal Server Error');
    }
});

// delete route to remove a tourist place
router.delete('/:id',(req,res)=>{
    const { id }= req.params;
    Tourist.findByIdAndDelete(id)
        .then(() => {
            console.log('Tourist place deleted successfully');
            res.redirect('/tourists'); // Redirect to the index route after deletion
        })
        .catch((error) => {
            console.error('Error deleting tourist place:', error);
            res.status(500).send('Internal Server Error');
        });
})
module.exports = router;