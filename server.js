const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Atlas bata liyeko connection string yahan halnuhos
mongoose.connect('mongodb+srv://admin:pass123@cluster0.mongodb.net/ckrpro');

const User = mongoose.model('User', { 
    u: { type: String, unique: true }, 
    p: String, 
    role: { type: String, default: 'user' } 
});

// Register API
app.post('/register', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.json({ success: true });
    } catch (e) { res.json({ success: false, msg: "User exists!" }); }
});

// Login API
app.post('/login', async (req, res) => {
    const user = await User.findOne({ u: req.body.u, p: req.body.p });
    if (user) res.json({ success: true, user });
    else res.json({ success: false });
});

// Admin: Get All Users
app.get('/users', async (req, res) => {
    const users = await User.find({ role: 'user' });
    res.json(users);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));
