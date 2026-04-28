const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
    userId: { type: String, required: true }, // The Firebase User UID
    quizId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz', required: true },
    quizTitle: { type: String, required: true },
    score: { type: Number, required: true },
    total: { type: Number, required: true },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Result', resultSchema);