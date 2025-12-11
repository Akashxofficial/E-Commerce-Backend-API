const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const authController = require('../controllers/authController');


// Register
router.post(
'/register',
[
body('name').notEmpty().withMessage('Name required'),
body('email').isEmail().withMessage('Valid email required'),
body('password').isLength({ min: 6 }).withMessage('Password min 6 chars'),
],
authController.register
);


// Login
router.post(
'/login',
[body('email').isEmail(), body('password').notEmpty()],
authController.login
);


// Refresh token
router.post('/refresh-token', authController.refreshToken);


// Logout (invalidate a refresh token)
router.post('/logout', authController.logout);


// Forgot password (simulated email)
router.post('/forgot-password', [body('email').isEmail()], authController.forgotPassword);


// Reset password
router.post('/reset-password', [body('token').notEmpty(), body('password').isLength({ min: 6 })], authController.resetPassword);


module.exports = router;