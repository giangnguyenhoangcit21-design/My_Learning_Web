const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { db } = require('../config/db');
const transporter = require('../config/email');
require('dotenv').config();

const frontendUrl = process.env.FRONTEND_URL || 'http://127.0.0.1:5500';

exports.register = (req, res) => {
    const { name, age, email, password } = req.body;
    db.query('SELECT email FROM users WHERE email = ?', [email], async (err, result) => {
        if (err) return res.status(500).json({ message: 'Server Error' });
        if (result.length > 0) return res.status(400).json({ message: 'Email already exists!' });

        const hashedPassword = await bcrypt.hash(password, 8);
        const defaultAvatar = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFg_6vjQq2KM57RSaUVM9sGXImwpM17cAUjkVHljliwhmdhw79OwfnAvv_Vs3riJJMlr4jrSR2V9dcrAB0VBaLbn3dgwXDRHfSU5lOBuNB8NCM4K2DtUMEwfv--kHiFCbNzBNfY7Mj79TZ_DRhPuWBj_pB3sAGFVoLlqyTWVtoR5Yhxqk1Sjrj4iCQsVMrCGqKaTDatk9B13myvR5wWR38jG5HiY49z8QMG3LcmmPxEhkN6Gg-QGmKTWUgV9w6_Zu6252Ad4cLeMlX';
        const verifyToken = crypto.randomBytes(32).toString('hex');

        const sql = `INSERT INTO users (name, age, email, password, role, current_level, stars, avatar_url, is_verified, verify_token) VALUES (?, ?, ?, ?, 'user', 0, 0, ?, 0, ?)`;
        db.query(sql, [name, age, email, hashedPassword, defaultAvatar, verifyToken], (err, result) => {
            if (err) return res.status(500).json({ message: 'Error creating account' });

            const verifyLink = `http://localhost:3000/api/auth/verify-email?token=${verifyToken}`;
            const mailOptions = {
                from: `"WonderLearn 🦊" <${process.env.EMAIL_USER}>`,
                to: email,
                subject: '🎉 Welcome to WonderLearn! - Verify Your Account',
                html: `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 3px solid #f49d25; border-radius: 15px; background-color: #fffaf0;">
                        <h2 style="color: #f49d25; text-align: center;">WonderLearn 🚀</h2>
                        <p>Hello <b>${name}</b>,</p>
                        <p>Welcome to the adventure! Please verify your email to activate your account:</p>
                        <div style="background: #fff; padding: 15px; border-radius: 10px; border: 1px solid #ddd;">
                            <p>👤 <b>Name:</b> ${name}</p>
                            <p>🎂 <b>Age:</b> ${age}</p>
                            <p>📧 <b>Email:</b> ${email}</p>
                        </div>
                        <p style="text-align: center; margin-top: 24px;">
                            <a href="${verifyLink}" style="background: #f49d25; color: white; padding: 12px 28px; text-decoration: none; border-radius: 20px; font-weight: bold; font-size: 16px;">Verify My Account</a>
                        </p>
                        <p style="color: #999; font-size: 12px; text-align: center; margin-top: 16px;">This link can only be used once. Do not share it with anyone.</p>
                    </div>`
            };
            transporter.sendMail(mailOptions, (error, info) => {
                if (error) console.log("❌ Email error:", error);
                else console.log("Email sent: " + info.response);
                res.status(200).json({ message: 'Registration successful! Please check your email to verify your account.' });
            });
        });
    });
};

exports.verifyEmail = (req, res) => {
    const { token } = req.query;
    if (!token) return res.status(400).send('Invalid verification link.');

    db.query('SELECT id FROM users WHERE verify_token = ? AND is_verified = 0', [token], (err, result) => {
        if (err || result.length === 0) {
            return res.send(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Verification Status - WonderLearn</title><link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;700;900&display=swap" rel="stylesheet"><style>body { font-family: 'Lexend', sans-serif; background-color: #f8f7f5; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; } .card { background: white; padding: 40px; border-radius: 30px; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); border: 4px solid white; ring: 4px rgba(244, 157, 37, 0.2); text-align: center; max-width: 400px; width: 90%; } .icon { font-size: 60px; margin-bottom: 20px; display: block; } h2 { color: #888; font-weight: 900; margin-bottom: 10px; } p { color: #666; margin-bottom: 30px; line-height: 1.6; } .btn { background: #f49d25; color: white; padding: 12px 30px; text-decoration: none; border-radius: 15px; font-weight: bold; box-shadow: 0 4px 0 0 #d68212; transition: all 0.2s; display: inline-block; } .btn:active { transform: translateY(4px); box-shadow: none; }</style></head><body><div class="card"><span class="icon">🦊</span><h2>Link Expired!</h2><p>This verification link is invalid or has already been used. Please try to log in to check your account status.</p><a href="${frontendUrl}/FrontEnd/Login/Login.html" class="btn">Back to Login</a></div></body></html>`);
        }
        db.query('UPDATE users SET is_verified = 1, verify_token = NULL WHERE id = ?', [result[0].id], (err) => {
            if (err) return res.status(500).send('Server Error');
            res.redirect(`${frontendUrl}/FrontEnd/Login/Login.html?verified=1`);
        });
    });
};

exports.login = (req, res) => {
    const { email, password } = req.body;
    db.query('SELECT * FROM users WHERE email = ?', [email], async (err, result) => {
        if (err) return res.status(500).json({ message: 'Server Error' });
        if (result.length === 0) return res.status(401).json({ message: 'Invalid email or password!' });

        const user = result[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid password!' });

        if (!user.is_verified) return res.status(403).json({ message: 'UNVERIFIED' });

        db.query('SELECT item_url FROM user_inventory WHERE user_id = ?', [user.id], (err, items) => {
            const ownedItems = items ? items.map(i => i.item_url) : [];
            res.json({
                message: 'Login successful',
                user: { id: user.id, name: user.name, role: user.role, current_level: user.current_level, stars: user.stars, avatar: user.avatar_url, ownedItems: ownedItems }
            });
        });
    });
};

exports.forgotPassword = (req, res) => {
    const { email } = req.body;
    db.query('SELECT * FROM users WHERE email = ?', [email], (err, result) => {
        if (result.length === 0) return res.status(404).json({ message: 'Email not found!' });

        const token = crypto.randomBytes(32).toString('hex');
        const expiry = Date.now() + 600000;

        db.query('UPDATE users SET reset_token = ?, reset_token_expiry = ? WHERE email = ?', [token, expiry, email], (err) => {
            if (err) return res.status(500).json({ message: 'Database Error' });

            const resetLink = `http://localhost:3000/api/auth/verify-reset-link?token=${token}`;
            const mailOptions = {
                from: `"WonderLearn 🦊" <${process.env.EMAIL_USER}>`,
                to: email,
                subject: '🔐 Password Reset - WonderLearn',
                html: `<div style="font-family: Arial, sans-serif; padding: 20px; border: 2px solid #f49d25; border-radius: 10px;"><h2 style="color: #f49d25;">Reset Your Password</h2><p>Hello,</p><p>Click the button below to set a new password (Link expires in 10 minutes):</p><a href="${resetLink}" style="background: #f49d25; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block; margin: 10px 0;">RESET PASSWORD</a></div>`
            };
            transporter.sendMail(mailOptions, (error) => {
                if (error) return res.status(500).json({ message: 'Email error' });
                res.json({ message: 'Reset link sent to your email!' });
            });
        });
    });
};

exports.verifyResetLink = (req, res) => {
    const { token } = req.query;
    if (!token) return res.status(400).send('Invalid reset link.');

    db.query('SELECT id FROM users WHERE reset_token = ? AND reset_token_expiry > ?', [token, Date.now()], (err, result) => {
        if (err || result.length === 0) {
            return res.send(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Reset Password - WonderLearn</title><link href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;700;900&display=swap" rel="stylesheet"><style>body { font-family: 'Lexend', sans-serif; background-color: #f8f7f5; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; } .card { background: white; padding: 40px; border-radius: 30px; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); border: 4px solid white; ring: 4px rgba(244, 157, 37, 0.2); text-align: center; max-width: 400px; width: 90%; } .icon { font-size: 60px; margin-bottom: 20px; display: block; } h2 { color: #888; font-weight: 900; margin-bottom: 10px; } p { color: #666; margin-bottom: 30px; line-height: 1.6; } .btn { background: #f49d25; color: white; padding: 12px 30px; text-decoration: none; border-radius: 15px; font-weight: bold; box-shadow: 0 4px 0 0 #d68212; transition: all 0.2s; display: inline-block; } .btn:active { transform: translateY(4px); box-shadow: none; }</style></head><body><div class="card"><span class="icon">🦊</span><h2>Link Expired!</h2><p>This password reset link is invalid or has expired. Please request a new one.</p><a href="${frontendUrl}/FrontEnd/Login/Login.html" class="btn">Back to Login</a></div></body></html>`);
        }
        res.redirect(`${frontendUrl}/FrontEnd/Reset_Password/Reset_Password.html?token=${token}`);
    });
};

exports.resetPassword = async (req, res) => {
    const { token, newPassword } = req.body;
    db.query('SELECT * FROM users WHERE reset_token = ? AND reset_token_expiry > ?', [token, Date.now()], async (err, result) => {
        if (err) return res.status(500).json({ message: 'Server Error' });
        if (result.length === 0) return res.status(400).json({ message: 'Invalid or expired link!' });

        const hashedPassword = await bcrypt.hash(newPassword, 8);
        db.query('UPDATE users SET password = ?, reset_token = NULL, reset_token_expiry = NULL WHERE id = ?', [hashedPassword, result[0].id], (err) => {
            if (err) return res.status(500).json({ message: 'Error updating password' });
            res.json({ message: 'Password updated successfully! Please login again.' });
        });
    });
};