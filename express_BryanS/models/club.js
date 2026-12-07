
const mongoose = require('mongoose');

const clubSchema = new mongoose.Schema({
    name: {type: String, required: true},
    type: {type: String,required: true},
    brand: {type: String, required: true},
    loft: {type: Number, required: true},
    distance:{type: Number, required: true},
    notes: {type: String,default: ""}
});

module.exports = mongoose.model('Club', clubSchema);