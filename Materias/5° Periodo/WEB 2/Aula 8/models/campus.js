const mongoose = require('mongoose');

const campusSchema = new mongoose.Schema({
    nome: {type: String, required: true},
    universidade: {type: String, required: true},
    endereco: {type: String, required: true},
    qtdAlunos: {type:Number}
});
module.exports = mongoose.model('Campus', campusSchema);