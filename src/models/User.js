const mongoose = require('mongoose');
const bcrypt = require('bcrypt');


const AddressSchema = new mongoose.Schema({
line1: String,
line2: String,
city: String,
state: String,
pincode: String,
country: String,
});


const userSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true, lowercase: true },
password: { type: String, required: true },
role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
address: AddressSchema,
createdAt: { type: Date, default: Date.now },
refreshTokens: [{ token: String, createdAt: Date }],
resetPasswordToken: String,
resetPasswordExpires: Date,
});


// Hash password before save
userSchema.pre('save', async function (next) {
if (!this.isModified('password')) return next();
const salt = await bcrypt.genSalt(10);
this.password = await bcrypt.hash(this.password, salt);
next();
});


userSchema.methods.comparePassword = async function (candidate) {
return bcrypt.compare(candidate, this.password);
};


module.exports = mongoose.model('User', userSchema);