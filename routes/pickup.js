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

// Schedule a pickup for an existing submission
router.post('/schedule/:id', userAuth, async (req, res) => {
    const { scheduledPickup } = req.body;

    try {
        const submission = await Submission.findById(req.params.id);
        if (!submission) return res.status(404).json({ msg: 'Submission not found' });

        if (submission.user.toString() !== req.session.userId) {
            return res.status(403).json({ msg: 'Forbidden' });
        }

        if (submission.status !== 'pending') {
            return res.status(400).json({ msg: 'Cannot schedule pickup for this submission' });
        }

        submission.scheduledPickup = scheduledPickup;
        submission.status = 'picked'; // Mark as picked for admin
        await submission.save();

        res.json({ msg: 'Pickup scheduled successfully', submission });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

// View all scheduled pickups for the logged-in user
router.get('/', userAuth, async (req, res) => {
    try {
        const pickups = await Submission.find({
            user: req.session.userId,
            status: { $in: ['picked', 'completed'] }
        });

        res.json(pickups);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

module.exports = router;
