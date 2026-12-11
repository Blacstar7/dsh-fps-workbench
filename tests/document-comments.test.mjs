import assert from 'node:assert/strict';
import test from 'node:test';
import { loadClientPlugin } from './client-harness.mjs';

const { createReviewComments, findReviewQuote, reviewMessage } = (await loadClientPlugin()).testHooks;
const entry = { file: '/workspace/review.md', quote: 'Ship it', before: 'One. ', after: '. Two.', note: 'Give a date.' };
const t = key => key;

function localStorageFixture() {
  const records = new Map();
  return {
    get length() { return records.size; },
    key(i) { return [...records.keys()][i]; },
    getItem(key) { return records.get(key) ?? null; },
    setItem(key, value) { records.set(key, value); },
    removeItem(key) { records.delete(key); },
  };
}

test('pending comments persist per session and only the accepted revisions clear', () => {
  const storage = localStorageFixture();
  const first = createReviewComments(storage);
  first.save('alpha', entry);
  first.save('beta', { ...entry, note: 'Leave unchanged.' });
  const store = createReviewComments(storage);
  const batch = store.read('alpha');
  assert.deepEqual(batch, first.read('alpha'));
  assert.equal(store.read('beta')[0].note, 'Leave unchanged.');
  assert.equal(store.read('gamma').length, 0);

  store.save('alpha', { ...batch[0], note: 'Give a month.' });
  store.save('alpha', { ...entry, file: '/workspace/other.md', note: 'Another file.' });
  store.accept('alpha', batch);
  const retry = store.read('alpha');
  assert.deepEqual(retry.map(row => row.note), ['Give a month.', 'Another file.']);
  store.accept('alpha', retry);
  store.accept('alpha', batch);
  assert.equal(createReviewComments(storage).read('alpha').length, 0);
  assert.equal(store.read('beta').length, 1);
});

test('a send receipt does not remove a revision edited in a second window', () => {
  const storage = localStorageFixture();
  const win = createReviewComments(storage);
  win.save('a', entry);
  const submitted = win.read('a');
  const other = createReviewComments(storage);
  other.save('a', { ...other.read('a')[0], note: 'Changed elsewhere.' });
  win.accept('a', submitted);
  win.invalidate(storage.key(0));
  assert.equal(win.read('a')[0].note, 'Changed elsewhere.');
});

test('comment-only sends and follow-ups contain the reviewed file, exact quote and feedback', () => {
  const second = { ...entry, file: '/workspace/other.md', note: 'Remove.' };
  const message = reviewMessage('', [entry, second], t);
  for (const text of ['commentPrompt', entry.file, second.file, entry.quote, entry.note, second.note])
    assert.ok(message.includes(text), text);
  assert.ok(reviewMessage('继续', [entry], t).startsWith('继续\n'));
  assert.equal(reviewMessage('Ordinary message', [], t), 'Ordinary message');
  assert.ok(reviewMessage('', [{ ...entry, repeated: true }], t).includes('One. Ship it. Two.'));
});

test('highlight identifies cross-format rendered text and uses context for recurring quotes', () => {
  const doc = 'Header. First: Ship it. Later: Ship it. Tomorrow.';
  assert.equal(findReviewQuote(doc, { quote: 'Ship it', before: 'Later: ', after: '. Tomorrow.', repeated: true }), doc.lastIndexOf('Ship it'));
  assert.equal(findReviewQuote(doc, { quote: 'Ship it' }), -1);
  assert.equal(findReviewQuote('A changed document', entry), -1);
  assert.equal(findReviewQuote('Ship it', { ...entry, repeated: true }), -1);
  assert.equal(findReviewQuote('A revised header. A unique phrase.', { quote: 'unique phrase' }), 20);
});
