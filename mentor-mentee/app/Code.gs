// MentorTrack backend: Google Apps Script + one private Google Sheet (see README.md)
const HEAD = { Students: ['code', 'token', 'email'],
               Updates: ['time', 'code', 'done', 'next', 'blocker', 'proof'] };

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index').setTitle('MentorTrack')
    .addMetaTag('viewport', 'width=device-width,initial-scale=1');
}

// Run once from the editor.
function setup() {
  const book = SpreadsheetApp.getActive();
  Object.keys(HEAD).forEach(name => {
    const s = book.getSheetByName(name) || book.insertSheet(name);
    if (!s.getLastRow()) s.appendRow(HEAD[name]);
  });
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('MENTOR_KEY')) p.setProperty('MENTOR_KEY', Utilities.getUuid());
  if (!p.getProperty('MENTOR_EMAIL')) p.setProperty('MENTOR_EMAIL', Session.getEffectiveUser().getEmail());
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('remind').timeBased().everyDays(1).atHour(18).create();
  ScriptApp.newTrigger('digest').timeBased().everyDays(1).atHour(20).create();
}

// Run after adding codes and emails to the Students tab.
function makeTokens() {
  const s = SpreadsheetApp.getActive().getSheetByName('Students');
  rows_('Students').forEach((r, i) => { if (!r[1]) s.getRange(i + 2, 2).setValue(Utilities.getUuid()); });
}

function rows_(name) {
  return SpreadsheetApp.getActive().getSheetByName(name).getDataRange().getValues().slice(1);
}

function student_(token) {
  const r = rows_('Students').find(x => token && x[1] === token);
  if (!r) throw new Error('This link is not valid. Ask your mentor for a new one.');
  return r[0];
}

function whoAmI(token) { return student_(token); }

// Stops typed text from running as a spreadsheet formula.
function clean_(v) {
  const t = String(v || '').trim().slice(0, 300);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function submitUpdate(token, u) {
  const code = student_(token);
  if (!clean_(u.done)) throw new Error('Write the work you did.');
  if (u.proof && !/^https?:\/\//i.test(u.proof)) throw new Error('Proof link must start with http.');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    SpreadsheetApp.getActive().getSheetByName('Updates')
      .appendRow([new Date(), code, clean_(u.done), clean_(u.next), clean_(u.blocker), clean_(u.proof)]);
  } finally { lock.releaseLock(); }
}

function daysAgo_(d) {
  const tz = Session.getScriptTimeZone();
  const day = x => Date.parse(Utilities.formatDate(x, tz, 'yyyy-MM-dd'));
  return Math.round((day(new Date()) - day(d)) / 864e5);
}

function board_() {
  const updates = rows_('Updates');
  return rows_('Students').filter(s => s[0]).map(s => {
    const mine = updates.filter(u => u[1] === s[0]);
    const last = mine[mine.length - 1];
    const age = last ? daysAgo_(last[0]) : null;
    const status = !last || last[4] || age >= 4 ? 'Red' : age >= 2 || !last[5] ? 'Amber' : 'Green';
    return { code: s[0], email: s[2], age: age, status: status,
             days: mine.map(u => daysAgo_(u[0])),
             note: !last ? 'No update yet' : last[4] ? 'Blocker: ' + last[4] : last[2] + (last[5] ? '' : ' (proof missing)') };
  });
}

function getBoard(key) {
  if (!key || key !== PropertiesService.getScriptProperties().getProperty('MENTOR_KEY'))
    throw new Error('Mentor link is not valid.');
  return board_().map(({ email, ...safe }) => safe);
}

function remind() {
  const tokens = new Map(rows_('Students').map(r => [r[0], r[1]]));
  board_().filter(s => s.email && s.age !== 0).forEach(s => MailApp.sendEmail(s.email, 'MentorTrack: send today\'s update',
    'It takes about a minute: ' + ScriptApp.getService().getUrl() + '?k=' + tokens.get(s.code)));
}

function digest() {
  const need = board_().filter(s => s.status !== 'Green');
  if (!need.length) return;
  MailApp.sendEmail(PropertiesService.getScriptProperties().getProperty('MENTOR_EMAIL'), 'MentorTrack: who to call',
    need.map(s => s.status + '  ' + s.code + '  ' + s.note).join('\n'));
}
