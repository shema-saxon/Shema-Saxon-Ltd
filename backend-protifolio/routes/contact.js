const express = require('express');
const router = express.Router();

// @route   POST api/contact
// @desc    Contact form submission
router.post('/', (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    // TODO: Send email using nodemailer or save to DB
    
    console.log('Contact form:', { name, email, message });
    
    res.json({ msg: 'Message sent successfully! We will contact you soon.' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

