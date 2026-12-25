const { test } = require('node:test');
const assert = require('node:assert/strict');
const { existsSync, readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const images = join(root, 'public', 'images');
const extension = '(?:png|jpe?g|webp|svg|avif)';

function checkReferences(references) {
  assert.ok(references.length > 0, 'Nenhuma referência a imagem local foi encontrada');
  const missing = references.filter(({ name }) => !existsSync(join(images, name)));
  assert.deepEqual(missing, [], 'Há imagens locais referenciadas que não existem em public/images');
}

test('as imagens locais referenciadas pelo CSS existem', () => {
  const file = 'app/globals.css';
  const source = readFileSync(join(root, file), 'utf8');
  const pattern = new RegExp('\\.\\./public/images/([\\w.-]+\\.' + extension + ')', 'g');
  checkReferences(Array.from(source.matchAll(pattern), ([, name]) => ({ file, name })));
});

test('as imagens locais dos componentes existem', () => {
  const references = [];
  for (const entry of readdirSync(join(root, 'components'), { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.tsx')) continue;
    const file = 'components/' + entry.name;
    const source = readFileSync(join(root, file), 'utf8');
    const pattern = new RegExp('/images/([\\w.-]+\\.' + extension + ')', 'g');
    for (const [, name] of source.matchAll(pattern)) references.push({ file, name });
    if (entry.name === 'ship-scene.tsx') {
      const shipImage = new RegExp("\\bimage: '([\\w.-]+\\." + extension + ")'", 'g');
      for (const [, name] of source.matchAll(shipImage)) references.push({ file, name });
    }
  }
  checkReferences(references);
});
