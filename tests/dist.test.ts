// SPDX-License-Identifier: MIT

// The browser builds in dist/ (npm run dist): the UMD build loaded like a <script> tag, and the ESM build imported
// like <script type="module">, each encrypting and decrypting the BIP38 test vector

import { readFileSync } from 'fs';
import { join } from 'path';
import { pathToFileURL } from 'url';
import { spawnSync } from 'child_process';

const DIST = join(__dirname, '..', 'dist');
const WIF = '5KN7MzqK5wt2TP1fQCYyHBtDrXdJuXbUzm4A9rKAteGu3Qi5CVR';
const PASSPHRASE = 'TestingOneTwoThree';
const ENCRYPTED_WIF = '6PRVWUbkzzsbcVac2qwfssoUJAN1Xhrg6bNk8J7Nzm5H7kxEbn2Nh2ZoGg';

describe('dist UMD build', () => {

  it.each(['bip38.umd.js', 'bip38.umd.min.js'])('%s sets window.bip38 and works', async (file: string) => {
    const code = readFileSync(join(DIST, file), 'utf8');
    const global = globalThis as any;
    delete global.bip38;
    // As in a browser: no CommonJS module and no AMD define, so the build sets the global
    new Function('exports', 'module', 'define', code)(undefined, undefined, undefined);
    expect(global.bip38).toBeDefined();

    const bip38 = new global.bip38.BIP38(global.bip38.cryptocurrencies.Bitcoin, 'mainnet');
    expect(await bip38.encrypt(WIF, PASSPHRASE)).toBe(ENCRYPTED_WIF);
    expect(await bip38.decrypt(ENCRYPTED_WIF, PASSPHRASE)).toBe(WIF);
    delete global.bip38;
  });
});

describe('dist ESM build', () => {

  it.each(['bip38.js', 'bip38.min.js'])('%s is imported as a module and works', (file: string) => {
    // Jest runs CommonJS, so a separate Node.js process imports the module
    const script = `
      import { BIP38, cryptocurrencies } from ${JSON.stringify(pathToFileURL(join(DIST, file)).href)};
      const bip38 = new BIP38(cryptocurrencies.Bitcoin, 'mainnet');
      const encrypted = await bip38.encrypt(${JSON.stringify(WIF)}, ${JSON.stringify(PASSPHRASE)});
      const wif = await bip38.decrypt(encrypted, ${JSON.stringify(PASSPHRASE)});
      console.log(JSON.stringify({ encrypted, wif }));
    `;
    const result = spawnSync(process.execPath, ['--input-type=module', '--no-warnings', '-e', script], { encoding: 'utf8' });
    expect(result.stderr).toBe('');
    expect(JSON.parse(result.stdout)).toEqual({ encrypted: ENCRYPTED_WIF, wif: WIF });
  }, 60000);
});
