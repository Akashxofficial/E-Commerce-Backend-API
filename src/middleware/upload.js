const multer = require('multer');

const storage = multer.memoryStorage(); // OR diskStorage({...})

const upload = multer({ storage });

module.exports = upload;
