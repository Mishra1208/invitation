# Save guest replies to Google Sheets

Do this once, on a computer, signed in to the Google account that owns the sheet.

1. Open the sheet. Choose **Extensions > Apps Script**.
2. Delete what is there, paste everything from `Code.gs`, and press **Save**.
3. Choose **setup** in the bar at the top and press **Run**. Google asks for
   permission. If it says the app is not verified, that is because you wrote it
   yourself: choose **Advanced**, then **Go to … (unsafe)**, then **Allow**.
   The sheet now has two tabs, **Replies** and **Totals**.
4. Choose **Deploy > New deployment**. Press the gear and pick **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Press **Deploy** and copy the **Web app URL** (it ends in `/exec`).
6. Put it in `src/config.js`: `rsvp = { sheetUrl: 'https://…/exec' }`.

"Anyone" lets guests send a reply. They cannot open or read the sheet, so keep
the sheet itself private.

If `Code.gs` changes later: **Deploy > Manage deployments > edit (pencil) >
Version: New version > Deploy**. The address stays the same.
