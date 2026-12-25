const assert = require('assert');
const html = require('fs').readFileSync(__dirname + '/index.html', 'utf8');
const core = html.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const {splitScript, timeLines, parseTime, toSrt, toVtt, shortTime, graphemes} =
  new Function(core + ';return {splitScript,timeLines,parseTime,toSrt,toVtt,shortTime,graphemes}')();

const text = 'നമസ്കാരം കൂട്ടുകാരേ! ഇന്ന് നമ്മൾ പുതിയൊരു കാര്യം പഠിക്കാൻ പോകുന്നു.\nവില 3.5 രൂപ മാത്രം, വേഗം വരൂ.';
for (const max of [8, 15, 22, 60]) {
  const lines = splitScript(text, max);
  assert.equal(lines.join(' '), text.replace(/\n/g, ' '), 'no word is lost');
  for (const l of lines) assert(graphemes(l) <= max || !l.includes(' '), `line too long: ${l}`);
}
assert.deepEqual(splitScript(' \n\n ', 20), []);

const cues = timeLines(splitScript(text, 15), 30000);
assert.equal(cues[0].start, 0);
assert.equal(cues.at(-1).end, 30000);
cues.forEach((c, i) => { assert(c.end > c.start); if (i) assert.equal(c.start, cues[i - 1].end); });

assert.equal(parseTime('90'), 90000);
assert.equal(parseTime('1:30.5'), 90500);
assert.equal(parseTime('1:02:03'), 3723000);
for (const bad of ['', 'abc', '1:', '-5']) assert(Number.isNaN(parseTime(bad)));
assert.equal(shortTime(59999), '1:00.00');

const one = [{start: 0, end: 3723004, text: 'a < b'}];
assert.equal(toSrt(one), '1\r\n00:00:00,000 --> 01:02:03,004\r\na < b\r\n');
assert(toVtt(one).startsWith('WEBVTT\n\n00:00:00.000 --> 01:02:03.004\na &lt; b'));
console.log('All tests passed');
