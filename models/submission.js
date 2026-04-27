const mongoose = require('mongoose');

const SubmissionSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    typeOfWaste: { type: String, required: true },
    description: { type: String },
    status: { type: String, enum: ['pending', 'picked', 'completed'], default: 'pending' },
    scheduledPickup: { type: Date },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Submission', SubmissionSchema);
