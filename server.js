const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"])

const dotenv = require('dotenv').config(); 
const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const app = express();
const path = require('path');
const methodOverride = require('method-override');
app.use(methodOverride('_method'));
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}`);
});
const Car = require('./models/car.js');
app.use(express.urlencoded({ extended: false }));

app.get('/', async (req, res) => {
  res.render('home.ejs')
  });

  app.get('/cars/new' , async (req, res) => {
    res.render('new.ejs')
  });

app.post("/cars", async (req, res) => {
  
   let createdCar = await Car.create(req.body);
    res.redirect("/cars");  
});

app.get('/cars', async (req, res) => {
    let allCars = await Car.find()
   res.render('index.ejs', {
      allCars: allCars 
    });
});

app.get('/cars/:id', async (req, res) => {
    let foundCar = await Car.findById(req.params.id)
    res.render('show.ejs', {
        foundCar: foundCar
    });
});

app.delete('/cars/:id', async (req, res) => {
    await Car.findByIdAndDelete(req.params.id)
    res.redirect('/cars');
});

app.get('/cars/:id/edit', async (req, res) => {
    let foundCar = await Car.findById(req.params.id)
    res.render('edit.ejs', {
        foundCar: foundCar
    });
});

app.put('/cars/:id', async (req, res) => {
    let updatedCarData = await Car.findByIdAndUpdate(req.params.id, {
        name: req.body.name,
        description: req.body.description,
        color: req.body.color
    }, { new: true });
    res.redirect('/cars');
});



  app.listen(3000, () => {
    console.log('Server is running on port 3000');
  });