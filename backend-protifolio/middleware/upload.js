const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const dotenv = require('dotenv');

dotenv.config();

// Guconfiguringa Cloudinary ukoresheje amazina ari muri .env yawe
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET
});

// Gukoresha memoryStorage (Ifoto iguma muri RAM, ntibitinda kuri disk)
const storage = multer.memoryStorage();

const upload = multer({ 
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB ni yo ntarengwa
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Iyi si ifoto! Mwongere mugerageze.'), false);
    }
  }
});

// Iyi ni yo ukoresha muri Route (single image upload)
const uploadImage = upload.single('image');

// Ubu buryo bukoresha "Upload Stream" kuko ifoto iri muri buffer
const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'portfolio',
        transformation: [
          { width: 500, height: 500, crop: 'fill' },
          { quality: 'auto' }
        ]
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );

    // Koherereza ya buffer ya ifoto kuri Cloudinary
    stream.end(file.buffer);
  });
};

module.exports = { uploadImage, uploadToCloudinary };