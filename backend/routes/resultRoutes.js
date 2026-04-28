const express = require('express');
const router = express.Router();
const Result = require('../models/Result');

router.post('/', async (req, res) => {
    try {
        const { 
            userId, 
            userEmail, 
            quizId, 
            quizTitle, 
            score, 
            totalQuestions, 
            dateCompleted 
        } = req.body;

        if (!userId || !quizId || score === undefined) {
            return res.status(400).json({ message: "Missing required fields for quiz submission." });
        }

        const newResult = new Result({
            userId,
            userEmail,
            quizId,
            quizTitle,
            score,
            total: totalQuestions, 
            dateCompleted: dateCompleted || new Date() 
        });

        await newResult.save();
        
        res.status(201).json(newResult);

    } catch (err) {
        console.error("Save Result Error:", err);
        res.status(500).json({ message: "Server error while saving result" });
    }
});

router.get('/:userId', async (req, res) => {
    try {
        const results = await Result.find({ userId: req.params.userId }).sort({ dateCompleted: -1 });
        
        res.json(results);
    } catch (err) {
        console.error("Fetch Results Error:", err);
        res.status(500).json({ message: "Server error while fetching results" });
    }
});

module.exports = router;