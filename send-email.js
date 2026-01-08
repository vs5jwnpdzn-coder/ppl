const nodemailer = require("nodemailer");
const fs = require("fs");

// HTML-Mail laden (neutraler Inhalt!)
const html = fs.readFileSync("./mail.html", "utf8");

// MAIL.RU DATEN
const MAILRU_USER = "deinname@mail.ru";
const MAILRU_PASS = "DEIN_PASSWORT_ODER_APP_PASS";

// EMPFÄNGER (klein halten!)
const BCC_RECIPIENTS = [
  "freund1@example.com",
  "freund2@example.com"
];

async function main() {
  const transporter = nodemailer.createTransport({
    host: "smtp.mail.ru",
    port: 465,
    secure: true,
    auth: {
      user: MAILRU_USER,
      pass: MAILRU_PASS,
    },
  });

  // SMTP testen
  await transporter.verify();
  console.log("Mail.ru SMTP Login OK");

  // Mail senden
  const info = await transporter.sendMail({
    from: `"Dein Name" <${MAILRU_USER}>`,
    to: MAILRU_USER,      // nicht leer lassen
    bcc: BCC_RECIPIENTS,  // max. 5–10 empfohlen
    subject: "Kurze Info",
    text: "Hallo, das ist eine kurze private Nachricht.",
    html,
  });

  console.log("Gesendet:", info.messageId);
}

main().catch(console.error);

//const GMAIL_USER = "paypai.service.benz@gmail.com";
//const GMAIL_APP_PASS = "osrvqiudzzybrjum";
//const GMAIL_USER = "paypai.service.holz@gmail.com";
//const GMAIL_APP_PASS = "drjcwcxucdumiaqn";
//"ghostskills10@gmail.com",
//"ghostskills10@gmail.com",
 // "Fabianmaurice1998@gmail.com",
 // "dimonchikbrate@gmail.com",
 