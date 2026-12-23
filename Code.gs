// วางใน Google Sheet > ส่วนขยาย > Apps Script
function doPost(e) {
  const safe = v => /^[=+\-@]/.test(v) ? "'" + v : v;
  const p = e.parameter;
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    .appendRow([new Date(), safe(p.email), safe(p.firstname), safe(p.lastname)]);
  return ContentService.createTextOutput('ok');
}
