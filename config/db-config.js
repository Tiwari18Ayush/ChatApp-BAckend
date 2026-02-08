const mongoose = require('mongoose');

async function connectDB() {
    try {
        // We use the variable directly from process.env
        await mongoose.connect(process.env.MONGO_URL);
        console.log("✅ MongoDB Connected to: " + mongoose.connection.name);
    } catch (error) {
        console.error("❌ MongoDB Connection Failed:", error.message);
        process.exit(1); // Exit process with failure
    }
}

module.exports = connectDB;