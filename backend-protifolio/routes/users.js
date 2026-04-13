const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');
const { uploadImage, uploadToCloudinary } = require('../middleware/upload');
const User = require('../models/User');

// @route   PUT api/users/profile-image
// @desc    Upload profile image
router.put('/profile-image', [auth, uploadImage], async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ msg: 'No image uploaded' });
    }
    
    const imageUrl = await uploadToCloudinary(req.file);
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { profileImage: imageUrl },
      { new: true }
    ).select('-password');
    
    res.json({ profileImage: user.profileImage });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route   GET api/users
// @desc    Get all users (admin)
router.get('/', auth, roleCheck(['admin']), async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

