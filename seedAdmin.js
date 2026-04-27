require('dotenv').config();
const mongoose = require('mongoose');
const User = require('models/User');

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error(err));

async function seedAdmin() {
    try {
        const adminExists = await User.findOne({ email: 'admin@ecotrack.com' });
        if (adminExists) {
            console.log('Admin already exists');
            process.exit();
        }

        const admin = new User({
            name: 'Admin',
            email: 'admin@ecotrack.com',
            password: 'admin123', // hashed automatically
            role: 'admin'
        });

        await admin.save();
        console.log('Admin user created: admin@ecotrack.com / admin123');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seedAdmin();
