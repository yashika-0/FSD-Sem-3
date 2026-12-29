
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/fsd_practical_db')
    .then(() => {
        console.log('MongoDB connected successfully');
    })
    .catch((err) => {
        console.log('MongoDB connection error:', err.message);
    });

module.exports = mongoose;
