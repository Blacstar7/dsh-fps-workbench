import assert from 'node:assert/strict';
import test from 'node:test';
import { loadClientPlugin } from './client-harness.mjs';

const { audioFileTarget, loadAudioFile } = (await loadClientPlugin()).testHooks;

test('audio links retain their own session, absolute paths and escaped filename characters', () => {
  assert.deepEqual(audioFileTarget('dsh-resource://file/session/s1//a/%E8%AF%95%20%23%3F.WAV?line=1'), {
    sessionId: 's1', path: '/a/试 #?.WAV',
  });
  assert.deepEqual(audioFileTarget('dsh-resource://file/session/s2/demos/a.mp3'), { sessionId: 's2', path: 'demos/a.mp3' });
  assert.equal(audioFileTarget('dsh-resource://file/session/s1/%GG'), null);
  assert.equal(audioFileTarget('https://example.com/a.mp3'), null);
});

function page(offset, data, eof, version = 'v1') {
  return { ok: true, value: { offset, data: Uint8Array.from(data), bytes: 4, eof, version } };
}

test('audio is assembled in order using bounded host reads and the file MIME type', async () => {
  const seen = [], progress = [];
  const signal = new AbortController().signal;
  const files = { async readBytes(session, path, { range }, receivedSignal) {
    assert.equal(session, 's1'); assert.equal(path, 'demo.M4A'); assert.equal(receivedSignal, signal);
    seen.push(range.offset);
    return range.offset === 0 ? page(0, [1, 2], false) : page(2, [3, 4], true);
  } };
  const { blob, version } = await loadAudioFile(files, 's1', 'demo.M4A', signal, value => progress.push(value));
  assert.deepEqual(seen, [0, 2]); assert.deepEqual(progress, [50]);
  assert.equal(version, 'v1'); assert.equal(blob.type, 'audio/mp4');
  assert.deepEqual([...new Uint8Array(await blob.arrayBuffer())], [1, 2, 3, 4]);
});

test('a preview never plays a file spliced from two revisions or an incomplete read', async () => {
  for (const [last, reason] of [[page(2, [3, 4], true, 'v2'), /audioChanged/], [page(2, [], false), /audioReadFailed/],
    [page(0, [3, 4], true), /audioReadFailed/], [page(2, [3], true), /audioChanged/], [{ ok: false }, /audioReadFailed/]]) {
    const files = { readBytes: async (_session, _path, { range }) => range.offset === 0 ? page(0, [1, 2], false) : last };
    await assert.rejects(loadAudioFile(files, 's', 'file.wav', new AbortController().signal, () => {}), reason);
  }
});

test('switching away discards an in-flight range before reporting progress or continuing', async () => {
  const controller = new AbortController();
  const files = { async readBytes() { controller.abort(); return page(0, [1, 2], false); } };
  await assert.rejects(loadAudioFile(files, 's', 'file.wav', controller.signal, () => assert.fail('stale progress')), { name: 'AbortError' });
});
