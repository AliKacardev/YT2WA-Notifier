const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// 6.7.24 sürümünde bu koruma patch-package ile ekleniyordu; 7.x bunu kendi içinde barındırır.
// Baileys güncellemelerinde korumanın kaybolmadığını doğrular.
test('Baileys, kapanan bağlantıda başarısız olan retry isteğinin hatasını yakalar', () => {
  const baileysEntry = require.resolve('@whiskeysockets/baileys');
  const sourcePath = path.join(path.dirname(baileysEntry), 'Socket', 'messages-recv.js');
  const source = fs.readFileSync(sourcePath, 'utf8');
  const start = source.indexOf('const attemptRetryRequest = async (');
  assert.notEqual(start, -1, 'attemptRetryRequest bulunmalıdır');
  const end = source.indexOf('\n    };', start);
  assert.notEqual(end, -1, 'attemptRetryRequest bloğunun sonu bulunmalıdır');

  const block = source.slice(start, end);
  assert.match(block, /try\s*{/);
  assert.match(block, /if \(!ws\.isOpen\)/);
  assert.match(block, /await sendRetryReceipt\(/);
  assert.match(block, /catch \(err\)/);
  assert.match(source, /await attemptRetryRequest\(node/);
});
