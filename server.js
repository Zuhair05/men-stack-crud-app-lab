const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"])

const dotenv = require('dotenv').config(); 
const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const app = express();
app.use(morgan('dev'));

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
    res.redirect("/");
    let findCars = await Car.findById()
    let updateCar= await Car.findByIdAndUpdate()
    let deleteCar= await Car.findByIdAndDelete()
    
  
});




  app.listen(3000, () => {
    console.log('Server is running on port 3000');
  });