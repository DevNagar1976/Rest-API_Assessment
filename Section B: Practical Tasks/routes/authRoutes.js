const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Helper route to quickly generate an admin token for testing Task 3
router.get('/generate-admin-token', (req, res) => {
    const token = jwt.sign({ id: 'dummy123', role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
});

module.exports = router;