// backend/utils/reminderCron.js
const cron = require('node-cron');
const nodemailer = require('nodemailer');
const Payment = require('../models/Payment');
const User = require('../models/User');

// 🕒 Schedule: runs every day at 9:00 AM
cron.schedule('0 9 * * *', async () => {
  try {
    console.log('🔔 Running daily payment reminder job...');

    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);

    // Find all unpaid payments due within the next 7 days
    const dueSoon = await Payment.find({
      due_date: { $gte: today, $lte: nextWeek },
      status: 'unpaid'
    }).populate('user', 'name email');

    if (!dueSoon.length) {
      console.log('✅ No upcoming due payments today.');
      return;
    }

    // Configure mail transporter using Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, // your Gmail
        pass: process.env.EMAIL_PASS  // App password (not normal password)
      }
    });

    // Loop through due payments and send reminders
    for (const p of dueSoon) {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: p.user.email,
        subject: `Payment Reminder: ${p.month} due soon`,
        html: `
          <h3>Hi ${p.user.name},</h3>
          <p>Your membership fee of <b>₹${p.amount}</b> for <b>${p.month}</b> is due on <b>${new Date(p.due_date).toLocaleDateString()}</b>.</p>
          <p>Please renew your membership soon to continue your workouts 💪.</p>
          <br/>
          <p>– Your Gym Team 🏋️‍♂️</p>
        `
      };

      await transporter.sendMail(mailOptions);
      console.log(`📧 Reminder sent to ${p.user.email}`);
    }

  } catch (err) {
    console.error('❌ Error in reminder job:', err);
  }
});
