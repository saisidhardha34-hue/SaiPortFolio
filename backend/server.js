const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// --- FILE SYSTEM STORAGE SETUP ---
const downloadsDir = path.join(__dirname, 'downloads');

if (!fs.existsSync(downloadsDir)) {
  fs.mkdirSync(downloadsDir, { recursive: true });
  console.log(`📁 Created local directory at: ${downloadsDir}`);
}

// --- MONGODB CONNECTION (Optional Fallback) ---
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/portfolioDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB successfully'))
.catch((err) => console.log('⚠️ MongoDB not connected. Form will save locally instead.'));

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', contactSchema);

// --- API ROUTES ---
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Backend is running smoothly' });
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please fill in all fields' });
    }

    const dateData = new Date().toISOString();

    // 1. SAVE TO LOCAL FILE MANAGER
    const filePath = path.join(downloadsDir, 'contact_messages.json');
    let localMessages = [];

    if (fs.existsSync(filePath)) {
      const fileData = fs.readFileSync(filePath, 'utf8');
      if (fileData) {
        localMessages = JSON.parse(fileData);
      }
    }

    localMessages.push({ name, email, message, date: dateData });
    fs.writeFileSync(filePath, JSON.stringify(localMessages, null, 2));
    console.log(`💾 Message saved locally to: ${filePath}`);

    // 2. SAVE TO MONGODB (If connected)
    try {
      if (mongoose.connection.readyState === 1) {
        const newContact = new Contact({ name, email, message });
        await newContact.save();
      }
    } catch(dbErr) {
      console.log('⚠️ Could not save to MongoDB, but saved locally.');
    }

    res.status(201).json({ success: true, message: 'Message sent successfully!' });

  } catch (error) {
    console.error('Error saving contact message:', error);
    res.status(500).json({ error: 'Server Error. Please try again later.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});