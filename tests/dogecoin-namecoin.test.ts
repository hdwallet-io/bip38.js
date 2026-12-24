// SPDX-License-Identifier: MIT

import { Dogecoin, Namecoin } from '../src/cryptocurrencies';
import { privateKeyToWIF, wifToPrivateKey } from '../src/wif';

import { BIP38 } from '../src';

jest.setTimeout(300_000);

// The mainnet WIF prefixes of the node software: Dogecoin 158 (0x9e), Namecoin 180 (0xb4). The Dogecoin WIF is
// from Dogecoin Core's base58_keys_valid.json; the same vectors as python-bip38 (tests/test_dogecoin_namecoin.py)
const PRIVATE_KEY = '81517fd848ebfeda7e2c684e7a3f5ebbb28b15d52d33d8a201d8873a0cdaf761';

describe.each([
  {
    name: 'Dogecoin', cryptocurrency: Dogecoin, wifPrefix: 0x9e,
    wif: '6K7a8wZW8A1oZxNd7wZz8PhgAAaDxybkzNpD1sGVvmSaBmc3Hg2',
    wifCompressed: 'QSx1G3pTYanYYTQSRdrb9dCXqTFeE4pRAFHN2psQgK9sUACsL5f7'
  },
  {
    name: 'Namecoin', cryptocurrency: Namecoin, wifPrefix: 0xb4,
    wif: '73sx23SCsWtnY1A94hDy7StiJg82GU92JSNaPAQDoBb73PjGa4z',
    wifCompressed: 'ThhsqbkFPxwZyqhLbJYEfTHFK1fzbGnQjxzELpVVUqjXfSXyHd7z'
  }
])('$name mainnet WIF prefix', ({ cryptocurrency, wifPrefix, wif, wifCompressed }) => {
  test('matches the node software', () => {
    expect(cryptocurrency.NETWORKS.mainnet.wifPrefix).toBe(wifPrefix);
    expect(privateKeyToWIF(PRIVATE_KEY, 'wif', cryptocurrency)).toBe(wif);
    expect(privateKeyToWIF(PRIVATE_KEY, 'wif-compressed', cryptocurrency)).toBe(wifCompressed);
    expect(wifToPrivateKey(wif, cryptocurrency)).toBe(PRIVATE_KEY);
  });

  test('BIP38 round trip', async () => {
    const bip38 = new BIP38(cryptocurrency, 'mainnet');
    const encryptedWIF = await bip38.encrypt(wifCompressed, 'hdwallet');
    expect(await bip38.decrypt(encryptedWIF, 'hdwallet')).toBe(wifCompressed);
  });
});
