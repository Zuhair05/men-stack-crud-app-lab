const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
    name:String,
    description:String,
    color:String,

})

const Car = mongoose.model('Car', carSchema); 
module.exports = Car;