const express = require('express');
const router = express.Router();
const User = require('../models/user');
const Submission = require('../models/submission');

// Middleware to check if admin is logged in
function adminAuth(req, res, next) {
    if (req.session && req.session.role === 'admin') {
        next();
    } else {
        res.status(401).json({ msg: 'Unauthorized: Admins only' });
    }
}

// Admin login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const admin = await User.findOne({ email, role: 'admin' });
        if (!admin) return res.status(400).json({ msg: 'Invalid credentials' });

        const isMatch = await admin.comparePassword(password);
        if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

        req.session.userId = admin._id;
        req.session.role = admin.role;

        res.json({ msg: 'Admin login successful' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

// Admin logout
router.post('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) return res.status(500).json({ msg: 'Logout failed' });
        res.clearCookie('connect.sid');
        res.json({ msg: 'Admin logged out successfully' });
    });
});

// Get all submissions (for dashboard)
router.get('/submissions', adminAuth, async (req, res) => {
    try {
        const submissions = await Submission.find().populate('user', 'name email');
        res.json(submissions);
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

// Update submission status (e.g., pending → picked → completed)
router.put('/submissions/:id/status', adminAuth, async (req, res) => {
    const { status } = req.body;
    try {
        const submission = await Submission.findById(req.params.id);
        if (!submission) return res.status(404).json({ msg: 'Submission not found' });

        submission.status = status;
        await submission.save();

        res.json({ msg: 'Submission status updated', submission });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

// Delete a submission
router.delete('/submissions/:id', adminAuth, async (req, res) => {
    try {
        const submission = await Submission.findByIdAndDelete(req.params.id);
        if (!submission) return res.status(404).json({ msg: 'Submission not found' });

        res.json({ msg: 'Submission deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
});

module.exports = router;
