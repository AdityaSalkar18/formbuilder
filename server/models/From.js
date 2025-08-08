const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    formtype: {
        type: String,
        required: true
    },
    questionText:{
        type: String,
        required: true
    },
    options: {
        type: String,
        required: true 
    },
    categories:{
        type: String,
        required: true
    },

    correctAnswer: mongoose.Schema.Types.Mixed,

});

const formSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    questions:[questionSchema],
})


module.exports = mongoose.model("Form", formSchema);