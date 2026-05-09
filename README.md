# Wedding Invitation — Static Site

Simple wedding invitation static site with a countdown and optional Google Sheets RSVPs.

## Overview

Static files: HTML, CSS and JavaScript that render a wedding invitation page with:

- Countdown to the wedding date
- RSVP input (client-side) which can be configured to post to a Google Sheet
- Stylized hero photo in a circular frame

## Files

- `wedding-invitation.html` — main markup
- `wedding-invitation.css` — styles
- `wedding-invitation.js` — page behavior, configuration and countdown logic

## Quick Start

1. Open `wedding-invitation.html` in a browser (double-click or serve with any static file server).
2. Edit the `W` object in `wedding-invitation.js` to update names, venue, time and the wedding `date`.
   - Example: `date: new Date("2026-11-28T18:00:00"),`
3. To change the hero photo either replace `img2.jpg` in the project root or set `W.photo` to a URL/path and the script will inject it into the circular `.photo-ring`.

## Countdown

The countdown reads the `W.date` value inside `wedding-invitation.js` and updates the elements `#cdD`, `#cdH`, `#cdM`, `#cdS` automatically.

## RSVP → Google Sheets (recommended for client)

1. Ask the client to create a Google Sheet and name a sheet/tab `RSVP`.
2. In the Sheet open **Extensions → Apps Script** and paste the Apps Script `doPost`/`doGet` code (see developer notes below).
3. Deploy → **New deployment** → **Web app**:
   - **Execute as**: Me (sheet owner)
   - **Who has access**: Anyone
   - Copy the Web App URL.
4. In `wedding-invitation.js` set `const RSVP_ENDPOINT = "<WEB_APP_URL>"` and the client site will POST RSVP objects to the Sheet.

Apps Script (paste into the Apps Script editor):

```js
function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('RSVP') || ss.insertSheet('RSVP');
    if (sheet.getLastRow() === 0) sheet.appendRow(['Timestamp','Name','Guests','Message','UserAgent']);
    const payload = JSON.parse(e.postData.contents || '{}');
    sheet.appendRow([new Date(), payload.name||'', payload.guests||'', payload.message||'', payload.userAgent||'']);
    const count = Math.max(0, sheet.getLastRow() - 1);
    return ContentService.createTextOutput(JSON.stringify({ status:'ok', count })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status:'error', message:err.message })).setMimeType(ContentService.MimeType.JSON);
  }
}
function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('RSVP');
  const count = sheet ? Math.max(0, sheet.getLastRow() - 1) : 0;
  return ContentService.createTextOutput(JSON.stringify({ status:'ok', count })).setMimeType(ContentService.MimeType.JSON);
}
```

## Security & Anti-spam Notes

- Deploy the Apps Script from the **client's** Google account so the sheet belongs to them.
- Consider adding a shared secret token check in the Apps Script and including that token with POST requests.
- For stronger protection, integrate reCAPTCHA or server-side verification.

## Customizations

- Add a `guests` input field in the HTML to allow the reporter to include guest count.
- Extend the Apps Script header row to store any extra fields you want to collect.

## Troubleshooting

- If RSVPs don't appear: verify the Web App was deployed and the correct URL is set in `wedding-invitation.js`.
- Check the browser console for network errors and the Apps Script execution logs for errors.

---
Created for the simple invitation project in this folder. If you want, I can also update `wedding-invitation.js` to include a `guests` input and automatically show the RSVP total on the page.
