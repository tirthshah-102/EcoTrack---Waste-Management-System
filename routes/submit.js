const express = require('express');
const router = express.Router();
const Submission = require('../models/submission');

// Middleware to check if user is logged in
function userAuth(req, res, next) {
    if (req.session && req.session.role === 'user') {
        next();
    } else {
        res.status(401).json({ msg: 'Unauthorized: Users only' });
    }
}

// Submit a new waste request
router.post('/', userAuth, async (req, res) => {
    const { typeOfWaste, description, scheduledPickup } = req.body;
    try {
        const submission = new Submission({
            user: req.session.userId,
            typeOfWaste,
            description,
            scheduledPickup
        });

        await submission.save();
        res.status(201).json({ msg: 'Submission created successfully', submission });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

// Get all submissions of logged-in user
router.get('/', userAuth, async (req, res) => {
    try {
        const submissions = await Submission.find({ user: req.session.userId });
        res.json(submissions);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

// Update a submission (only if status is pending)
router.put('/:id', userAuth, async (req, res) => {
    const { typeOfWaste, description, scheduledPickup } = req.body;
    try {
        const submission = await Submission.findById(req.params.id);
        if (!submission) return res.status(404).json({ msg: 'Submission not found' });
        if (submission.user.toString() !== req.session.userId) {
            return res.status(403).json({ msg: 'Forbidden' });
        }
        if (submission.status !== 'pending') {
            return res.status(400).json({ msg: 'Cannot edit submission once pickup is scheduled' });
        }

        submission.typeOfWaste = typeOfWaste || submission.typeOfWaste;
        submission.description = description || submission.description;
        submission.scheduledPickup = scheduledPickup || submission.scheduledPickup;

        await submission.save();
        res.json({ msg: 'Submission updated', submission });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

// Delete a submission (only if pending)
router.delete('/:id', userAuth, async (req, res) => {
    try {
        const submission = await Submission.findById(req.params.id);
        if (!submission) return res.status(404).json({ msg: 'Submission not found' });
        if (submission.user.toString() !== req.session.userId) {
            return res.status(403).json({ msg: 'Forbidden' });
        }
        if (submission.status !== 'pending') {
            return res.status(400).json({ msg: 'Cannot delete submission once pickup is scheduled' });
        }

        await submission.deleteOne();
        res.json({ msg: 'Submission deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

module.exports = router;
