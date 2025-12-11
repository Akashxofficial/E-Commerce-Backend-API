exports.sendResetEmail = (email, link) => {
// In real app -> integrate nodemailer, sendgrid, SES etc.
console.log('--- Simulated reset email ---');
console.log(`To: ${email}`);
console.log(`Reset link: ${link}`);
console.log('-----------------------------');
};