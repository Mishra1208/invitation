// Saves wedding replies into this Google Sheet.
// Paste into Extensions > Apps Script, then run "setup" once.

const EVENTS = ['Engagement', 'Haldi', 'Mehndi', 'Wedding', 'Reception'];
const HEAD = ['Time', 'Name', 'Coming', 'Guests'].concat(EVENTS, ['Reply ID']);

// Makes the "Replies" and "Totals" tabs. Safe to run again; it never deletes replies.
function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  book.setSpreadsheetTimeZone('Asia/Kolkata');
  repliesTab(book);
  let t = book.getSheetByName('Totals');
  if (!t) t = book.insertSheet('Totals');
  t.clear();
  const rows = [['Function', 'People coming'], ['Replies: yes', '=COUNTIF(Replies!C:C,"Yes")'], ['Replies: no', '=COUNTIF(Replies!C:C,"No")']];
  EVENTS.forEach(function (name, i) {
    const col = String.fromCharCode(69 + i); // E, F, G…
    rows.push([name, '=SUMIFS(Replies!D:D,Replies!C:C,"Yes",Replies!' + col + ':' + col + ',"Yes")']);
  });
  t.getRange(1, 1, rows.length, 2).setValues(rows);
  t.getRange(1, 1, 1, 2).setFontWeight('bold').setBackground('#9c0f2b').setFontColor('#fff4dc');
  t.setColumnWidth(1, 160).setColumnWidth(2, 140);
}

function repliesTab(book) {
  let s = book.getSheetByName('Replies');
  if (s) return s;
  s = book.insertSheet('Replies', 0);
  s.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#9c0f2b').setFontColor('#fff4dc');
  s.setFrozenRows(1);
  s.setColumnWidth(1, 150).setColumnWidth(2, 220);
  s.getRange('A2:A').setNumberFormat('d mmm yyyy, h:mm am/pm');
  s.hideColumns(HEAD.length);
  return s;
}

// Called by the website each time a guest replies.
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const r = JSON.parse(e.postData.contents);
    let name = String(r.name || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    const id = String(r.id || '').replace(/[^a-z0-9]/gi, '').slice(0, 40);
    if (!name || !id || typeof r.coming !== 'boolean') return answer(false);
    if (/^[=+\-@']/.test(name)) name = "'" + name; // never let a name act as a formula
    const guests = r.coming ? Math.min(20, Math.max(1, Math.round(Number(r.guests)) || 1)) : 0;
    const going = r.coming && Array.isArray(r.events) ? r.events : [];
    const row = [new Date(), name, r.coming ? 'Yes' : 'No', guests]
      .concat(EVENTS.map(function (n) { return going.indexOf(n) >= 0 ? 'Yes' : ''; }), ['id' + id]);

    lock.waitLock(15000); // two guests replying together never overwrite each other
    const s = repliesTab(SpreadsheetApp.getActiveSpreadsheet());
    const last = s.getLastRow();
    // the same guest changing their reply updates their row
    const ids = last > 1 ? s.getRange(2, HEAD.length, last - 1, 1).getValues().map(function (v) { return v[0]; }) : [];
    const at = ids.indexOf('id' + id);
    s.getRange(at >= 0 ? at + 2 : last + 1, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush();
    return answer(true);
  } catch (err) {
    console.error(err);
    return answer(false);
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return answer(true); }

function answer(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
