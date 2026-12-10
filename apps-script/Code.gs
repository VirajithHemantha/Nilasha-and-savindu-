/**
 * Nilasha & Savindu — RSVP & Wishes → Google Sheets
 *
 * Setup:
 *  1. Open the spreadsheet → Extensions → Apps Script. Replace Code.gs with this file and save.
 *  2. Run `setup` once from the editor (choose it in the toolbar, click Run) and allow the permissions.
 *     This creates the "RSVP" and "Wishes" sheets with headers. (They are also created automatically
 *     on the first submission if you skip this step.)
 *  3. Deploy → New deployment → type "Web app".
 *       Execute as: Me      Who has access: Anyone
 *     Copy the Web app URL (ends with /exec).
 *  4. In the website project set GOOGLE_SCRIPT_URL=<that URL> (.env.local locally, and in your
 *     hosting provider's environment variables), then redeploy the site.
 *  After editing this script later: Deploy → Manage deployments → Edit → Version: New version.
 */

const SPREADSHEET_ID = '1XzNmJn3EyI9G180fjvrLv81L2diQm4QnqCKk8_GMdao';

const SHEETS = {
  rsvp: {
    name: 'RSVP',
    headers: ['Timestamp', 'Name', 'Attending', 'Number of Guests', 'Invited As'],
  },
  wish: {
    name: 'Wishes',
    headers: ['Timestamp', 'Name', 'Wishes', 'Invited As'],
  },
};

/** Run once from the editor to create both sheets with headers. */
function setup() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  Object.keys(SHEETS).forEach(function (key) {
    getSheet_(ss, SHEETS[key]);
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const config = SHEETS[data.type];
    if (!config) return json_({ ok: false, error: 'Unknown type' });

    const name = clean_(data.name, 100);
    if (!name) return json_({ ok: false, error: 'Name is required' });

    const sheet = getSheet_(SpreadsheetApp.openById(SPREADSHEET_ID), config);
    const now = new Date();
    let row;

    if (data.type === 'rsvp') {
      if (typeof data.attending !== 'boolean') return json_({ ok: false, error: 'Attending is required' });
      const guests = data.attending ? Math.max(1, Math.min(20, Math.round(Number(data.guests)) || 1)) : 0;
      row = [now, name, data.attending ? 'Yes' : 'No', guests, clean_(data.invitedAs, 120)];
    } else {
      const message = clean_(data.message, 1000, true);
      if (!message) return json_({ ok: false, error: 'Message is required' });
      row = [now, name, message, clean_(data.invitedAs, 120)];
    }

    sheet.appendRow(row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Lets you open the /exec URL in a browser to check the deployment is live. */
function doGet() {
  return json_({ ok: true, status: 'RSVP & Wishes endpoint is running' });
}

/** Returns the sheet, creating it (with bold, frozen headers) if it does not exist yet. */
function getSheet_(ss, config) {
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) sheet = ss.insertSheet(config.name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(config.headers);
    sheet
      .getRange(1, 1, 1, config.headers.length)
      .setFontWeight('bold')
      .setBackground('#4A6151')
      .setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    sheet.getRange('A:A').setNumberFormat('yyyy-mm-dd hh:mm:ss');
    sheet.autoResizeColumns(1, config.headers.length);
  }
  return sheet;
}

/** Trims text and stops values like "=SUM(...)" being run as spreadsheet formulas. */
function clean_(value, max, keepNewlines) {
  if (typeof value !== 'string') return '';
  let s = keepNewlines ? value.trim() : value.replace(/\s+/g, ' ').trim();
  s = s.slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
