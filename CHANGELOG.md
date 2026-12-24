# Changelog

## [1.1.1](https://github.com/hdwallet-io/bip38.js/tree/1.1.1) (2026-12-24)

[Full Changelog](https://github.com/hdwallet-io/bip38.js/compare/1.1.0...1.1.1)

**Fix Bugs:**

- Fix: WIF prefix of Dogecoin `mainnet`, `0x9e` (158) from Dogecoin Core (was `0xf1`, its `testnet` prefix), like python-bip38 v1.6.1. WIFs made by earlier versions now read only as `testnet`. [@ahmetenesdur](https://github.com/ahmetenesdur) [@meherett](https://github.com/meherett)
- Fix: WIF prefix of Namecoin `mainnet`, `0xb4` (180) from Namecoin Core (was `0x80`, the Bitcoin prefix). [@ahmetenesdur](https://github.com/ahmetenesdur) [@meherett](https://github.com/meherett)

**Enhancements:**

- Update: CONTRIBUTING with pull request limits, like hdwallet.js. [@meherett](https://github.com/meherett)

**Dependencies:**

- Update: `@hdwallet/core` development dependency into `^1.1.0`, which has the same prefixes. [@meherett](https://github.com/meherett)

## [1.1.0](https://github.com/hdwallet-io/bip38.js/tree/1.1.0) (2026-12-23)

[Full Changelog](https://github.com/hdwallet-io/bip38.js/compare/1.0.0...1.1.0)

The first stable release from the bip38.js repository, with the changes of 1.0.1-beta.0.

**New Cryptocurrencies:**

| Name                                                  | Networks  |
|:------------------------------------------------------|:---------:|
| [Triangles](https://github.com/SamiAhmed7777/tri7)    | `mainnet` |

**New Additions:**

- Add: Triangles cryptocurrency, with the WIF (193) and P2PKH address (65) prefixes of its chain source, like python-bip38 v1.6.0. [@meherett](https://github.com/meherett)
- Add: browser builds in `dist/`: ESM (`bip38.js`, `bip38.min.js`) and UMD (`bip38.umd.js`, `bip38.umd.min.js`, as `window.bip38`), tested in CI on every run. [@meherett](https://github.com/meherett)
- Add: `cryptocurrencies` export of the package entry point, so the browser builds can reach the cryptocurrency classes. [@meherett](https://github.com/meherett)

**Enhancements:**

- Change: move `@hdwallet/bip38` from the [hdwallet.js](https://github.com/hdwallet-io/hdwallet.js) repository into its own repository, with its own version, tests, releases and documentation; its history is kept. [@meherett](https://github.com/meherett)
- Update: README like python-bip38, with Node.js & browser installation and documentation, Node.js version & coverage badges. [@meherett](https://github.com/meherett)
- Update: `engines` of the package, Node.js 22 or newer, the versions tested in CI (22, 24 & 26). [@meherett](https://github.com/meherett)
- Update: the tests run on every push to master too, sending the coverage to Coveralls. [@meherett](https://github.com/meherett)
- Update: pre-releases (alpha, beta, rc) are published to npm under the `next` tag, so `npm install @hdwallet/bip38` keeps the stable version. [@meherett](https://github.com/meherett)
- Drop: the "still under development and not ready for production use" note from the README, as 1.0.0 is stable. [@meherett](https://github.com/meherett)

## [1.0.1-beta.0](https://github.com/hdwallet-io/bip38.js/tree/1.0.1-beta.0) (2026-12-23)

[Full Changelog](https://github.com/hdwallet-io/bip38.js/compare/1.0.0...1.0.1-beta.0)

**New Additions:**

- Add: browser builds in `dist/`: ESM (`bip38.js`, `bip38.min.js`) and UMD (`bip38.umd.js`, `bip38.umd.min.js`, as `window.bip38`), tested in CI on every run. [@meherett](https://github.com/meherett)
- Add: `cryptocurrencies` export of the package entry point, so the browser builds can reach the cryptocurrency classes. [@meherett](https://github.com/meherett)

**Enhancements:**

- Update: README like python-bip38, with Node.js & browser installation and documentation, Node.js version & coverage badges. [@meherett](https://github.com/meherett)
- Update: `engines` of the package, Node.js 22 or newer, the versions tested in CI (22, 24 & 26). [@meherett](https://github.com/meherett)
- Update: the tests run on every push to master too, sending the coverage to Coveralls. [@meherett](https://github.com/meherett)
- Update: pre-releases (alpha, beta, rc) are published to npm under the `next` tag, so `npm install @hdwallet/bip38` keeps the stable version. [@meherett](https://github.com/meherett)
- Change: move `@hdwallet/bip38` from the [hdwallet.js](https://github.com/hdwallet-io/hdwallet.js) repository into its own repository, with its own version, tests, releases and documentation; its history is kept. [@meherett](https://github.com/meherett)
- Drop: the "still under development and not ready for production use" note from the README, as 1.0.0 is stable. [@meherett](https://github.com/meherett)

## [1.0.0](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0) (2026-12-22)

Released from the hdwallet.js repository, with `@hdwallet/core` 1.0.0 under the same version.

**Enhancements:**

- Update: first stable release, with no changes to the package since 1.0.0-beta.14. [@meherett](https://github.com/meherett)

## [1.0.0-beta.14](https://github.com/hdwallet-io/hdwallet.js/tree/1.0.0-beta.14) (2026-12-14)

Released from the hdwallet.js repository, with `@hdwallet/core` 1.0.0-beta.14 under the same version.

**New Additions:**

- Add: `@hdwallet/bip38` package, a TypeScript port of python-bip38. [@meherett](https://github.com/meherett)
  - BIP38 encrypt & decrypt of Wallet Import Format (WIF) keys, without EC multiply
  - EC multiply, with intermediate codes (with or without lot & sequence), new encrypted WIFs & confirmation codes
  - Every cryptocurrency of `@hdwallet/core` that supports BIP38, on each of its networks
  - Async methods that keep browsers responsive, with progress callbacks, and blocking `*Sync` variants
  - Tests with the python-bip38 v1.5.1 vectors, including Bismuth, and examples of each mode
