// Plak dit in Google Sheets: Extensies > Apps Script. Daarna: Implementeren > Nieuwe implementatie > Web-app,
// "Uitvoeren als: ik", "Wie heeft toegang: iedereen". Kopieer de web-app-URL naar RESULT_URL in index.html.
function doPost(e) {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Resultaten') ||
           SpreadsheetApp.getActiveSpreadsheet().insertSheet('Resultaten');
  if (sh.getLastRow() === 0) sh.appendRow(['Datum', 'Onderdeel', 'Niveau', 'Goed', 'Totaal', 'Sterren', 'Minuten', 'Fouten', 'ts']);
  var r = JSON.parse(e.postData.contents);
  var fouten = (r.fouten || []).map(function (f) { return f.vraag + ' -> ' + f.gegeven + ' (juist: ' + f.juist + ')'; }).join(' | ');
  sh.appendRow([r.datum, r.onderdeel, r.niveau, r.goed, r.totaal, r.sterren, r.minuten, fouten, r.ts]);
  return ContentService.createTextOutput('ok');
}
