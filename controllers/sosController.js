import nodemailer from "nodemailer";

export const sendSosEmail = async (req, res) => {
  try {
    const { lat, lng, personName, sosType, problemDescription } = req.body;


    let transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER || 'rizviahmedabbas313@gmail.com',
        pass: process.env.EMAIL_PASS || 'your_gmail_app_password_here'
      }
    });

    const locationMsg = lat && lng
      ? ` Exact GPS Location:\nhttps://www.google.com/maps/search/?api=1&query=${lat},${lng}`
      : 'GPS Location: Unavailable';

    const mailOptions = {
      from: process.env.EMAIL_USER || 'rizviahmedabbas313@gmail.com',
      to: [
        'rizviahmedabbas313@gmail.com',
        'sanikaghorpade40@gmail.com',
        'Pawaresheeta11@gmail.com'
      ],
      subject: ` URGENT SOS ALERT: ${personName || 'User'} is in IMMEDIATE DANGER`,
      text: `THIS IS AN AUTOMATED EMERGENCY MESSAGE \n\n` +
        `================================\n` +
        ` Victim Name: ${personName || 'Unknown User'}\n` +
        ` Alert Type: ${sosType || 'General Emergency'}\n` +
        ` Situation: ${problemDescription || 'User activated multi-tap emergency protocol in the app.'}\n` +
        `================================\n\n` +
        `I am currently in danger and require immediate assistance. ` +
        `My SOS protocol has been silently triggered via the Parvati Path app.\n\n` +
        `${locationMsg}\n\n` +
        `Please dispatch help to my location instantly!`
    };

    let info = await transporter.sendMail(mailOptions);
    console.log("SOS email sent: " + info.response);
    res.status(200).json({ message: "SOS Email sent successfully!" });
  } catch (error) {
    console.error("Error sending SOS email: ", error);
    res.status(500).json({ error: "Failed to send SOS email.", message: error.message });
  }
};
