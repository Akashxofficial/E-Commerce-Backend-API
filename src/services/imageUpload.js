// src/services/imageUpload.js
// Helper to upload images — prefers Cloudinary if configured, otherwise returns local file paths.
// Requires cloudinary config in src/services/cloudinary.js (exports configured cloudinary instance).

const fs = require('fs');
const path = require('path');
const cloudinary = require('./cloudinary'); // this file should export configured cloudinary.v2
const util = require('util');
const unlinkAsync = util.promisify(fs.unlink);

/**
 * Upload a single file to Cloudinary (if credentials present) or move to local /uploads folder.
 * @param {Object} file - multer file object
 * @returns {Promise<string>} - URL/path of uploaded file
 */
async function uploadSingle(file) {
  if (!file) return null;

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  // If Cloudinary env vars exist, upload there
  if (cloudName && apiKey && apiSecret) {
    try {
      const res = await cloudinary.uploader.upload(file.path, {
        folder: 'ecommerce_products',
      });
      // remove local temp file
      try { await unlinkAsync(file.path); } catch (e) { /* ignore */ }
      return res.secure_url || res.url;
    } catch (err) {
      console.error('Cloudinary upload error:', err.message || err);
      // fallback to local
    }
  }

  // Fallback: keep file locally in /uploads and return relative path
  const uploadsDir = path.join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

  const filename = `${Date.now()}_${file.originalname}`;
  const dest = path.join(uploadsDir, filename);

  // move from multer temp location to uploads
  try {
    fs.renameSync(file.path, dest);
    return `/uploads/${filename}`;
  } catch (err) {
    console.error('Local file move error:', err.message || err);
    // as last resort return original path
    return file.path;
  }
}

/**
 * Upload multiple files (array from multer).
 * Returns array of URLs/paths.
 * @param {Array} files
 */
async function uploadMultiple(files) {
  if (!files || !files.length) return [];
  const results = [];
  for (const f of files) {
    const url = await uploadSingle(f);
    if (url) results.push(url);
  }
  return results;
}

module.exports = { uploadSingle, uploadMultiple };
