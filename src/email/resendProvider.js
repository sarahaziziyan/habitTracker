// Resend over SMTP: host smtp.resend.com, user "resend", password = the Resend API key.
const nodemailer = require('nodemailer');
const config = require('../config');

const transport = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  secure: config.smtp.secure,   // true for port 465
  auth: { user: config.smtp.user, pass: config.smtp.password },
});

module.exports = {
  send: ({ to, subject, text, html }) =>
    transport.sendMail({ from: config.smtp.from, to, subject, text, html }),
};
