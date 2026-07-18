# Contact Form Setup

The contact form emails every message to the configured inbox. It can also add every message to a Google Sheet.

## 1. Configure Gmail email delivery

1. Open [Google Account Security](https://myaccount.google.com/security) while logged in to the Gmail account that will send contact messages.
2. Turn on **2-Step Verification**.
3. Search for and open **App passwords**.
4. Create an App Password named `SnapTools Contact Form` and copy its 16-character value.
5. In `.env.local`, add these values. Do not commit this file or share the password.

```env
SMTP_USER=your-gmail-address@gmail.com
SMTP_PASS=paste-the-16-character-app-password-here
CONTACT_TO_EMAIL=the-inbox-that-should-receive-messages@gmail.com
```

For Vercel, add the same three values in **Project → Settings → Environment Variables**, then redeploy.

## 2. Create the Google Sheet log

1. Open [Google Sheets](https://sheets.new) and name the file `SnapTools Contact Messages`.
2. Rename the first tab to `Messages`.
3. Open **Extensions → Apps Script**.
4. Replace the starter code with this code. Choose a long, random value for `SHARED_SECRET`.

```javascript
const SHARED_SECRET = "replace-with-a-long-random-secret";

function doPost(event) {
  const data = JSON.parse(event.postData.contents);
  if (data.secret !== SHARED_SECRET) return ContentService.createTextOutput(JSON.stringify({ success: false }));

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Messages");
  if (sheet.getLastRow() === 0) sheet.appendRow(["Submitted at", "Name", "Email", "Message"]);
  sheet.appendRow([data.submittedAt, data.name, data.email, data.message]);
  return ContentService.createTextOutput(JSON.stringify({ success: true }));
}
```

5. Click **Deploy → New deployment**.
6. Select **Web app**.
7. Set **Execute as** to `Me` and **Who has access** to `Anyone`.
8. Click **Deploy**, approve Google permissions, then copy the Web app URL.
9. Add these values to `.env.local` and Vercel. The secret must exactly match the Apps Script value.

```env
GOOGLE_SHEET_WEB_APP_URL=paste-the-web-app-url-here
GOOGLE_SHEET_SECRET=the-same-long-random-secret
```

10. Restart local development or redeploy on Vercel. Submit a test message and confirm it reaches both Gmail and the `Messages` sheet.

## Security notes

- The Gmail App Password and Google Sheet secret are private. Never put either in browser code or GitHub.
- If a secret is ever shared in chat or committed accidentally, revoke it and create a new one.
- The form includes a hidden anti-spam field, but a CAPTCHA/rate-limit service should be added before high traffic.
