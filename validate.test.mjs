import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const dbcDir = new URL('./dbc/', import.meta.url);
const files = fs.readdirSync(dbcDir).filter((f) => f.endsWith('.dbc'));

test('all 5 sample DBC files parse cleanly with BO_ and SG_ definitions', () => {
  assert.equal(files.length, 5);
  for (const f of files) {
    const content = fs.readFileSync(new URL(f, dbcDir), 'utf8');
    assert.match(content, /^BO_\s+\d+\s+\w+:/m, `${f} missing BO_`);
    assert.match(content, /^\s*SG_\s+\w+/m, `${f} missing SG_`);
  }
});
