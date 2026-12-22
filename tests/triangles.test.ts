// SPDX-License-Identifier: MIT

import { Triangles } from '../src/cryptocurrencies';
import { checkDecode } from '../src/libs/base58';
import { getChecksum } from '../src/crypto';
import { privateKeyToWIF } from '../src/wif';

import { BIP38 } from '../src';

jest.setTimeout(300_000);

// The Triangles key of python-hdwallet at m/44'/2223'/0'/0/0 of the "abandon ... about" mnemonic, its address
// checked with bip_utils (P2PKH prefix 65, WIF prefix 193 of triangles_v5 src/base58.h); the same vectors as
// python-bip38 (tests/test_triangles.py)
const PRIVATE_KEY = '793818ceb675caf19085530cceeeb70e79d42e1d02139dc6ea003b3f6355d869';
const WIF = 'VcyL8QyEZ662TMq8TTDoHMkA9pKBUMUpjg7iteNVNVN8jSe5gCqs';
const ADDRESS = 'TWrw4PfBWQkanfBfEVrAhLkhjyJaMQLNE6';
const ENCRYPTED_WIF = '6PYPvdwBB2mMPY3Lq6MYgr7AAREUVojL1VoLCSyYsFSJD7sX1ipetfJPxG';

const EC_MULTIPLY = {
  intermediatePassphrase: 'passphraseb7ruSMxpLXYjC4jcnMmVFrA1T4MhCU2NQJBuAafWDroywY1VE2mKS1LTUAQySa',
  seed: '99241d58245c883896f80843d2846672d7312e6195ca1a6c',
  privateKey: 'f8b13003012f554e859156356a947cbc856181aa14bba74c2b1e7200b3abd702',
  encryptedWIF: '6PoSQi8rQLh9C7TRpczZ9eYycP9z1fWYpPWXKZ1WjbcEpP6Eh9yZ47SBDu',
  confirmationCode: 'cfrm38VXdGs96Ws1s6unsHx3MFmbCRxuZzNPhkgBYxUdMSGx9QQLzCAW5WZn5SnkiBn5fyrxhUg',
  address: 'TFkbDjVJRmpH4eWfmy2odf4FLWjAB4CdpU',
  wif: 'VhF7zv6e4883DdbGZFb5Uh23c8YXSqNewuPnB4NNb4VrL1Fr6gCs'
};

const addressHash = (address: string): Uint8Array => getChecksum(new TextEncoder().encode(address));

describe('Triangles', () => {

  it('encrypts and decrypts without EC multiply', () => {
    const bip38 = new BIP38(Triangles, 'mainnet');
    expect(privateKeyToWIF(PRIVATE_KEY, 'wif-compressed', Triangles, 'mainnet')).toBe(WIF);

    const encryptedWIF = bip38.encryptSync(WIF, 'TestingOneTwoThree');
    expect(encryptedWIF).toBe(ENCRYPTED_WIF);
    // The encrypted key commits to the Triangles address
    expect(checkDecode(encryptedWIF).slice(3, 7)).toEqual(addressHash(ADDRESS));

    const decrypted = bip38.decryptSync(encryptedWIF, 'TestingOneTwoThree', { detail: true });
    expect(decrypted.privateKey).toBe(PRIVATE_KEY);
    expect(decrypted.wif).toBe(WIF);
    expect(decrypted.address).toBe(ADDRESS);
  });

  it('creates, confirms and decrypts with EC multiply', () => {
    const bip38 = new BIP38(Triangles, 'mainnet');
    expect(BIP38.intermediateCodeSync('MOLON LABE', { lot: 100000, sequence: 1, ownerSalt: '75ed1cdeb254cb38' }))
      .toBe(EC_MULTIPLY.intermediatePassphrase);

    const created = bip38.createNewEncryptedWIF(EC_MULTIPLY.intermediatePassphrase, 'wif-compressed', { seed: EC_MULTIPLY.seed });
    expect(created.encryptedWIF).toBe(EC_MULTIPLY.encryptedWIF);
    expect(created.confirmationCode).toBe(EC_MULTIPLY.confirmationCode);
    expect(created.address).toBe(EC_MULTIPLY.address);
    expect(checkDecode(created.encryptedWIF).slice(3, 7)).toEqual(addressHash(EC_MULTIPLY.address));

    expect(bip38.confirmCodeSync('MOLON LABE', created.confirmationCode, { detail: true }).address).toBe(EC_MULTIPLY.address);

    const decrypted = bip38.decryptSync(created.encryptedWIF, 'MOLON LABE', { detail: true });
    expect(decrypted.privateKey).toBe(EC_MULTIPLY.privateKey);
    expect(decrypted.wif).toBe(EC_MULTIPLY.wif);
    expect(decrypted.address).toBe(EC_MULTIPLY.address);
  });
});
