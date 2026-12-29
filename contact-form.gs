/* The contact form's sender. It lives in Hyrum's Google account at
   script.google.com, deployed as a web app (Execute as: Me, Who has access:
   Anyone). This file is the copy to paste in. The deployment's /exec address
   goes in FORM_URL in src/lib.mjs.

   It only ever mails TO, so the open address can't be used to mail anyone else. */

var TO = 'whittierht@gmail.com';

function doPost(e) {
  var p = (e && e.parameter) || {};
  var ok = false;
  try {
    ok = send(p);
  } catch (err) {
    console.error(err);
  }
  // The page asks for JSON. With JavaScript off the visitor sees this text.
  if (p.js) {
    return ContentService.createTextOutput(JSON.stringify({ ok: ok }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput(ok
    ? 'Sent. Thanks for writing.'
    : "That didn't go through. Email " + TO + ' instead.');
}

function send(p) {
  if (p._honey) return true; // a bot filled in the hidden field, so drop it quietly
  var name = line(p.name, 100);
  var email = line(p.email, 200);
  var site = line(p.website, 300);
  var message = String(p.message || '').trim().slice(0, 10000);
  if (!name || !message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return false;

  MailApp.sendEmail({
    to: TO,
    replyTo: email,
    name: 'hyrumwhittier.com',
    subject: 'Portfolio message from ' + name,
    body: name + '\n' + email + (site ? '\n' + site : '') + '\n\n' + message + '\n'
  });
  return true;
}

function line(v, max) {
  return String(v || '').replace(/\s+/g, ' ').trim().slice(0, max);
}

/* Run this once from the editor. Google asks for permission to send mail as
   you, then one test message lands in the inbox. */
function test() {
  send({ name: 'Form test', email: 'test@example.com', message: 'The contact form script can send mail.' });
}
