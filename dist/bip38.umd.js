const __$G = (typeof globalThis !== 'undefined' ? globalThis: typeof window !== 'undefined' ? window: typeof global !== 'undefined' ? global: typeof self !== 'undefined' ? self: {});
(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? factory(exports) :
    typeof define === 'function' && define.amd ? define(['exports'], factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory(global.bip38 = {}));
})(this, (function (exports) { 'use strict';

    // SPDX-License-Identifier: MIT
    const __name__ = 'bip38';
    const __version__ = '1.1.0';
    const __license__ = 'MIT';
    const __author__ = 'Meheret Tesfaye Batu';
    const __email__ = 'meherett.batu@gmail.com';
    const __description__ = 'BIP38 passphrase-protected private keys for Bitcoin and 150+ cryptocurrencies, with TypeScript.';
    const __url__ = 'https://hdwallet.io';
    const __source__ = 'https://github.com/hdwallet-io/bip38.js';
    const __changelog__ = 'https://github.com/hdwallet-io/bip38.js/blob/master/CHANGELOG.md';
    const __tracker__ = 'https://github.com/hdwallet-io/bip38.js/issues';
    const __keywords__ = [
        'bip38', 'bitcoin', 'private-key', 'hdwallet', 'encrypt', 'decrypt', 'passphrase', 'wif', 'security'
    ];
    const __websites__ = [
        'https://talonlab.org',
        'https://hdwallet.online',
        'https://hd.wallet',
        __url__
    ];

    var info = /*#__PURE__*/Object.freeze({
        __proto__: null,
        __name__: __name__,
        __version__: __version__,
        __license__: __license__,
        __author__: __author__,
        __email__: __email__,
        __description__: __description__,
        __url__: __url__,
        __source__: __source__,
        __changelog__: __changelog__,
        __tracker__: __tracker__,
        __keywords__: __keywords__,
        __websites__: __websites__
    });

    // SPDX-License-Identifier: MIT
    // Non-EC-multiplied & EC-multiplied private key prefixes
    const NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX = 0x0142;
    const EC_MULTIPLIED_PRIVATE_KEY_PREFIX = 0x0143;
    // Non-EC-multiplied Wallet Import Format (WIF) flags
    const NO_EC_MULTIPLIED_WIF_FLAG = 0xc0;
    const NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG = 0xe0;
    // Magic bytes of intermediate passphrases, with and without lot and sequence
    const MAGIC_LOT_AND_SEQUENCE = 0x2ce9b3e1ff39e251n;
    const MAGIC_NO_LOT_AND_SEQUENCE = 0x2ce9b3e1ff39e253n;
    // EC-multiplied flags, with and without lot and sequence
    const MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG = 0x04;
    const MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG = 0x24;
    const MAGIC_NO_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG = 0x00;
    const MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG = 0x20;
    // Confirmation code prefix
    const CONFIRMATION_CODE_PREFIX = 0x643bf6a89an;
    // Order of the secp256k1 group
    const NP = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n;
    // Wallet Import Format (WIF) and public key types
    const WIF_TYPES = ['wif', 'wif-compressed'];
    const PUBLIC_KEY_TYPES = ['uncompressed', 'compressed'];
    // Flags that mean compression, lot & sequence, non-EC, EC and illegal
    const FLAGS = {
        compression: [
            MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG, MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 0x28, 0x2c, 0x30, 0x34, 0x38, 0x3c, 0xe0, 0xe8, 0xf0, 0xf8
        ],
        lotAndSequence: [
            MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG, MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 0x0c, 0x14, 0x1c, 0x2c, 0x34, 0x3c
        ],
        nonEC: [
            NO_EC_MULTIPLIED_WIF_FLAG, NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG, 0xc8, 0xd0, 0xd8, 0xe8, 0xf0, 0xf8
        ],
        ec: [
            0x00, 0x04, 0x08, 0x0c, 0x10, 0x14, 0x18, 0x1c, 0x20, 0x24, 0x28, 0x2c, 0x30, 0x34, 0x38, 0x3c
        ],
        illegal: [
            0xc4, 0xcc, 0xd4, 0xdc, 0xe4, 0xec, 0xf4, 0xfc
        ]
    };
    // Default scrypt cost of the passphrase step (BIP38 fixes N=16384, r=8, p=8)
    const SCRYPT_N = 16384;
    const SCRYPT_R = 8;
    const SCRYPT_P = 8;

    var consts = /*#__PURE__*/Object.freeze({
        __proto__: null,
        NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX: NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX,
        EC_MULTIPLIED_PRIVATE_KEY_PREFIX: EC_MULTIPLIED_PRIVATE_KEY_PREFIX,
        NO_EC_MULTIPLIED_WIF_FLAG: NO_EC_MULTIPLIED_WIF_FLAG,
        NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG: NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG,
        MAGIC_LOT_AND_SEQUENCE: MAGIC_LOT_AND_SEQUENCE,
        MAGIC_NO_LOT_AND_SEQUENCE: MAGIC_NO_LOT_AND_SEQUENCE,
        MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG: MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG,
        MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG: MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG,
        MAGIC_NO_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG: MAGIC_NO_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG,
        MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG: MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG,
        CONFIRMATION_CODE_PREFIX: CONFIRMATION_CODE_PREFIX,
        NP: NP,
        WIF_TYPES: WIF_TYPES,
        PUBLIC_KEY_TYPES: PUBLIC_KEY_TYPES,
        FLAGS: FLAGS,
        SCRYPT_N: SCRYPT_N,
        SCRYPT_R: SCRYPT_R,
        SCRYPT_P: SCRYPT_P
    });

    // SPDX-License-Identifier: MIT
    /** The base of every cryptocurrency: its networks, and the Base58 alphabet when it has its own. */
    class ICryptocurrency {
        static NETWORKS;
        static ALPHABET;
    }
    class Adcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb0,
                addressPrefix: 0x17
            }
        };
    }
    class Anon extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x0582
            }
        };
    }
    class Argoneum extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xbf,
                addressPrefix: 0x32
            }
        };
    }
    class Artax extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x97,
                addressPrefix: 0x17
            }
        };
    }
    class Aryacoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x97,
                addressPrefix: 0x17
            }
        };
    }
    class Asiacoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x97,
                addressPrefix: 0x17
            }
        };
    }
    class Auroracoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x97,
                addressPrefix: 0x17
            }
        };
    }
    class Avian extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x3c
            }
        };
    }
    class Axe extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xcc,
                addressPrefix: 0x37
            }
        };
    }
    class Bata extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xa4,
                addressPrefix: 0x19
            }
        };
    }
    class BeetleCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x99,
                addressPrefix: 0x1a
            }
        };
    }
    class BelaCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x99,
                addressPrefix: 0x19
            }
        };
    }
    class Bismuth extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x4f545b
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x017ab685
            }
        };
    }
    class BitCloud extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x99,
                addressPrefix: 0x19
            }
        };
    }
    class Bitcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x00
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x6f
            },
            regtest: {
                wifPrefix: 0xef,
                addressPrefix: 0x6f
            }
        };
        static ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    }
    class BitcoinAtom extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x17
            }
        };
    }
    class BitcoinGold extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x26
            }
        };
    }
    class BitcoinGreen extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x2e,
                addressPrefix: 0x26
            }
        };
    }
    class BitcoinPlus extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x99,
                addressPrefix: 0x19
            }
        };
    }
    class BitcoinPrivate extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x1325
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x1957
            }
        };
    }
    class BitcoinSV extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x00
            }
        };
    }
    class BitcoinZ extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x1cb8
            }
        };
    }
    class Bitcore extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x03
            }
        };
    }
    class BitSend extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xcc,
                addressPrefix: 0x66
            }
        };
    }
    class Blackcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x99,
                addressPrefix: 0x19
            }
        };
    }
    class Blocknode extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x4b,
                addressPrefix: 0x19
            },
            testnet: {
                wifPrefix: 0x89,
                addressPrefix: 0x55
            }
        };
    }
    class BlockStamp extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x00
            }
        };
    }
    class Bolivarcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xd5,
                addressPrefix: 0x55
            }
        };
    }
    class BritCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x99,
                addressPrefix: 0x19
            }
        };
    }
    class CanadaeCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x9c,
                addressPrefix: 0x1c
            }
        };
    }
    class Cannacoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x9c,
                addressPrefix: 0x1c
            }
        };
    }
    class Clams extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x85,
                addressPrefix: 0x89
            }
        };
    }
    class ClubCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x99,
                addressPrefix: 0x1c
            }
        };
    }
    class Compcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x9c,
                addressPrefix: 0x1c
            }
        };
    }
    class CPUChain extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x1c
            }
        };
    }
    class CranePay extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x7b,
                addressPrefix: 0x1c
            }
        };
    }
    class Crave extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x99,
                addressPrefix: 0x46
            }
        };
    }
    class Dash extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xcc,
                addressPrefix: 0x4c
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x8c
            }
        };
    }
    class DeepOnion extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x9f,
                addressPrefix: 0x1f
            }
        };
    }
    class Defcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x9e,
                addressPrefix: 0x1e
            }
        };
    }
    class Denarius extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x9e,
                addressPrefix: 0x1e
            }
        };
    }
    class Diamond extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xda,
                addressPrefix: 0x5a
            }
        };
    }
    class DigiByte extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x1e
            }
        };
    }
    class Digitalcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x9e,
                addressPrefix: 0x1e
            }
        };
    }
    class Divi extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xd4,
                addressPrefix: 0x1e
            },
            testnet: {
                wifPrefix: 0xd4,
                addressPrefix: 0x1e
            }
        };
    }
    class Dogecoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xf1,
                addressPrefix: 0x1e
            },
            testnet: {
                wifPrefix: 0xf1,
                addressPrefix: 0x71
            }
        };
    }
    class Ecoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xdc,
                addressPrefix: 0x5c
            }
        };
    }
    class EDRCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xdd,
                addressPrefix: 0x5d
            }
        };
    }
    class eGulden extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb0,
                addressPrefix: 0x30
            }
        };
    }
    class Einsteinium extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xa1,
                addressPrefix: 0x21
            }
        };
    }
    class Elastos extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x21
            }
        };
    }
    class Energi extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x6a,
                addressPrefix: 0x21
            }
        };
    }
    class EuropeCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xa8,
                addressPrefix: 0x21
            }
        };
    }
    class Evrmore extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x21
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x6f
            }
        };
    }
    class ExclusiveCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xa1,
                addressPrefix: 0x21
            }
        };
    }
    class Feathercoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x8e,
                addressPrefix: 0x0e
            }
        };
    }
    class Firo extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xd2,
                addressPrefix: 0x52
            }
        };
    }
    class Firstcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xa3,
                addressPrefix: 0x23
            }
        };
    }
    class FIX extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x3c,
                addressPrefix: 0x23
            },
            testnet: {
                wifPrefix: 0xed,
                addressPrefix: 0x4c
            }
        };
    }
    class Flashcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc4,
                addressPrefix: 0x44
            }
        };
    }
    class Flux extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x1cb8
            }
        };
    }
    class Foxdcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x23
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x5f
            }
        };
    }
    class FujiCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xa4,
                addressPrefix: 0x24
            }
        };
    }
    class GameCredits extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xa6,
                addressPrefix: 0x26
            }
        };
    }
    class GCRCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x9a,
                addressPrefix: 0x26
            }
        };
    }
    class GoByte extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc6,
                addressPrefix: 0x26
            }
        };
    }
    class Gridcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xbe,
                addressPrefix: 0x3e
            }
        };
    }
    class GroestlCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x24
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x6f
            }
        };
    }
    class Gulden extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x62,
                addressPrefix: 0x26
            }
        };
    }
    class Helleniccoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb0,
                addressPrefix: 0x30
            }
        };
    }
    class Hempcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xa8,
                addressPrefix: 0x28
            }
        };
    }
    class Horizen extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x2089
            }
        };
    }
    class Hush extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x1cb8
            }
        };
    }
    class InsaneCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x37,
                addressPrefix: 0x66
            }
        };
    }
    class InternetOfPeople extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x31,
                addressPrefix: 0x75
            }
        };
    }
    class IXCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x8a
            }
        };
    }
    class Jumbucks extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xab,
                addressPrefix: 0x2b
            }
        };
    }
    class Kobocoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xa3,
                addressPrefix: 0x23
            }
        };
    }
    class Komodo extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xbc,
                addressPrefix: 0x3c
            }
        };
    }
    class Landcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb0,
                addressPrefix: 0x30
            }
        };
    }
    class LBRYCredits extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x1c,
                addressPrefix: 0x55
            }
        };
    }
    class Linx extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xcb,
                addressPrefix: 0x4b
            }
        };
    }
    class Litecoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb0,
                addressPrefix: 0x30
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x6f
            }
        };
    }
    class LitecoinCash extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb0,
                addressPrefix: 0x1c
            }
        };
    }
    class LitecoinZ extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x0ab3
            }
        };
    }
    class Lkrcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb0,
                addressPrefix: 0x30
            }
        };
    }
    class Lynx extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xad,
                addressPrefix: 0x2d
            }
        };
    }
    class Mazacoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xe0,
                addressPrefix: 0x32
            }
        };
    }
    class Megacoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb2,
                addressPrefix: 0x32
            }
        };
    }
    class Minexcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x4b
            }
        };
    }
    class Monacoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb0,
                addressPrefix: 0x32
            }
        };
    }
    class Monk extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x37,
                addressPrefix: 0x33
            }
        };
    }
    class Myriadcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb2,
                addressPrefix: 0x32
            }
        };
    }
    class Namecoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x34
            }
        };
    }
    class Navcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x96,
                addressPrefix: 0x35
            }
        };
    }
    class Neblio extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb5,
                addressPrefix: 0x35
            }
        };
    }
    class Neoscoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb1,
                addressPrefix: 0x35
            }
        };
    }
    class Neurocoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb5,
                addressPrefix: 0x35
            }
        };
    }
    class NewYorkCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xbc,
                addressPrefix: 0x3c
            }
        };
    }
    class NIX extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x26
            }
        };
    }
    class Novacoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x88,
                addressPrefix: 0x08
            }
        };
    }
    class NuBits extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x96,
                addressPrefix: 0x19
            }
        };
    }
    class NuShares extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x95,
                addressPrefix: 0x3f
            }
        };
    }
    class OKCash extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x03,
                addressPrefix: 0x37
            }
        };
    }
    class Omni extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x00
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x6f
            }
        };
    }
    class Onix extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xcb,
                addressPrefix: 0x4b
            }
        };
    }
    class Particl extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x6c,
                addressPrefix: 0x38
            }
        };
    }
    class Peercoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb7,
                addressPrefix: 0x37
            }
        };
    }
    class Pesobit extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb7,
                addressPrefix: 0x37
            }
        };
    }
    class Phore extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xd4,
                addressPrefix: 0x37
            }
        };
    }
    class Pinkcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x83,
                addressPrefix: 0x03
            }
        };
    }
    class Pivx extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xd4,
                addressPrefix: 0x1e
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x8b
            }
        };
    }
    class PoSWCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb7,
                addressPrefix: 0x37
            }
        };
    }
    class Potcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb7,
                addressPrefix: 0x37
            }
        };
    }
    class ProjectCoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x75,
                addressPrefix: 0x37
            }
        };
    }
    class Putincoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xb7,
                addressPrefix: 0x37
            }
        };
    }
    class Qtum extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x3a
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x78
            }
        };
    }
    class Rapids extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x2e,
                addressPrefix: 0x3d
            }
        };
    }
    class Ravencoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x3c
            },
            testnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x6f
            }
        };
    }
    class Reddcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xbd,
                addressPrefix: 0x3d
            }
        };
    }
    class Ripple extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x00
            }
        };
        static ALPHABET = 'rpshnaf39wBUDNEGHJKLM4PQRST7VWXYZ2bcdeCg65jkm8oFqi1tuvAxyz';
    }
    class Ritocoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x8b,
                addressPrefix: 0x19
            }
        };
    }
    class RSK extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x00
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x6f
            }
        };
    }
    class Rubycoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xbc,
                addressPrefix: 0x3c
            }
        };
    }
    class Safecoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xbd,
                addressPrefix: 0x3d
            }
        };
    }
    class Saluscoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xbf,
                addressPrefix: 0x3f
            }
        };
    }
    class Scribe extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x6e,
                addressPrefix: 0x3c
            }
        };
    }
    class ShadowCash extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xbf,
                addressPrefix: 0x3f
            },
            testnet: {
                wifPrefix: 0xff,
                addressPrefix: 0x7f
            }
        };
    }
    class Slimcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x46,
                addressPrefix: 0x3f
            },
            testnet: {
                wifPrefix: 0x57,
                addressPrefix: 0x6f
            }
        };
    }
    class Smileycoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x05,
                addressPrefix: 0x19
            }
        };
    }
    class Solarcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x92,
                addressPrefix: 0x12
            }
        };
    }
    class Stash extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xcc,
                addressPrefix: 0x4c
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x8c
            }
        };
    }
    class Stratis extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xbf,
                addressPrefix: 0x3f
            },
            testnet: {
                wifPrefix: 0xbf,
                addressPrefix: 0x41
            }
        };
    }
    class Sugarchain extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x3f
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x42
            }
        };
    }
    class Syscoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x3f
            }
        };
    }
    class ThoughtAI extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x7b,
                addressPrefix: 0x07
            }
        };
    }
    class TOACoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc1,
                addressPrefix: 0x41
            }
        };
    }
    class Triangles extends ICryptocurrency {
        // Cryptographic Triangles, prefixes of github.com/SamiAhmed7777/triangles_v5 (src/base58.h)
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc1,
                addressPrefix: 0x41
            }
        };
    }
    class TWINS extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x42,
                addressPrefix: 0x49
            },
            testnet: {
                wifPrefix: 0xed,
                addressPrefix: 0x4c
            }
        };
    }
    class UltimateSecureCash extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xbf,
                addressPrefix: 0x44
            }
        };
    }
    class Unobtanium extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xe0,
                addressPrefix: 0x82
            }
        };
    }
    class Vcash extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc7,
                addressPrefix: 0x47
            }
        };
    }
    class Verge extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x9e,
                addressPrefix: 0x1e
            }
        };
    }
    class Vertcoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x47
            }
        };
    }
    class Viacoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc7,
                addressPrefix: 0x47
            },
            testnet: {
                wifPrefix: 0xff,
                addressPrefix: 0x7f
            }
        };
    }
    class Vivo extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc6,
                addressPrefix: 0x46
            }
        };
    }
    class Voxels extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc6,
                addressPrefix: 0x46
            }
        };
    }
    class VirtualCash extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc7,
                addressPrefix: 0x47
            }
        };
    }
    class Wagerr extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc7,
                addressPrefix: 0x49
            }
        };
    }
    class Whitecoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc9,
                addressPrefix: 0x49
            }
        };
    }
    class Wincoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xc9,
                addressPrefix: 0x49
            }
        };
    }
    class XUEZ extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xd4,
                addressPrefix: 0x4b
            }
        };
    }
    class Ycash extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x1c28
            }
        };
    }
    class Zcash extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x1cb8
            },
            testnet: {
                wifPrefix: 0xef,
                addressPrefix: 0x1d25
            }
        };
    }
    class ZClassic extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x1cb8
            }
        };
    }
    class Zetacoin extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0xe0,
                addressPrefix: 0x50
            }
        };
    }
    class ZooBC extends ICryptocurrency {
        static NETWORKS = {
            mainnet: {
                wifPrefix: 0x80,
                addressPrefix: 0x00
            }
        };
    }
    /** Every cryptocurrency above, by class name. */
    const CRYPTOCURRENCIES = {
        Adcoin,
        Anon,
        Argoneum,
        Artax,
        Aryacoin,
        Asiacoin,
        Auroracoin,
        Avian,
        Axe,
        Bata,
        BeetleCoin,
        BelaCoin,
        Bismuth,
        BitCloud,
        Bitcoin,
        BitcoinAtom,
        BitcoinGold,
        BitcoinGreen,
        BitcoinPlus,
        BitcoinPrivate,
        BitcoinSV,
        BitcoinZ,
        Bitcore,
        BitSend,
        Blackcoin,
        Blocknode,
        BlockStamp,
        Bolivarcoin,
        BritCoin,
        CanadaeCoin,
        Cannacoin,
        Clams,
        ClubCoin,
        Compcoin,
        CPUChain,
        CranePay,
        Crave,
        Dash,
        DeepOnion,
        Defcoin,
        Denarius,
        Diamond,
        DigiByte,
        Digitalcoin,
        Divi,
        Dogecoin,
        Ecoin,
        EDRCoin,
        eGulden,
        Einsteinium,
        Elastos,
        Energi,
        EuropeCoin,
        Evrmore,
        ExclusiveCoin,
        Feathercoin,
        Firo,
        Firstcoin,
        FIX,
        Flashcoin,
        Flux,
        Foxdcoin,
        FujiCoin,
        GameCredits,
        GCRCoin,
        GoByte,
        Gridcoin,
        GroestlCoin,
        Gulden,
        Helleniccoin,
        Hempcoin,
        Horizen,
        Hush,
        InsaneCoin,
        InternetOfPeople,
        IXCoin,
        Jumbucks,
        Kobocoin,
        Komodo,
        Landcoin,
        LBRYCredits,
        Linx,
        Litecoin,
        LitecoinCash,
        LitecoinZ,
        Lkrcoin,
        Lynx,
        Mazacoin,
        Megacoin,
        Minexcoin,
        Monacoin,
        Monk,
        Myriadcoin,
        Namecoin,
        Navcoin,
        Neblio,
        Neoscoin,
        Neurocoin,
        NewYorkCoin,
        NIX,
        Novacoin,
        NuBits,
        NuShares,
        OKCash,
        Omni,
        Onix,
        Particl,
        Peercoin,
        Pesobit,
        Phore,
        Pinkcoin,
        Pivx,
        PoSWCoin,
        Potcoin,
        ProjectCoin,
        Putincoin,
        Qtum,
        Rapids,
        Ravencoin,
        Reddcoin,
        Ripple,
        Ritocoin,
        RSK,
        Rubycoin,
        Safecoin,
        Saluscoin,
        Scribe,
        ShadowCash,
        Slimcoin,
        Smileycoin,
        Solarcoin,
        Stash,
        Stratis,
        Sugarchain,
        Syscoin,
        ThoughtAI,
        TOACoin,
        Triangles,
        TWINS,
        UltimateSecureCash,
        Unobtanium,
        Vcash,
        Verge,
        Vertcoin,
        Viacoin,
        Vivo,
        Voxels,
        VirtualCash,
        Wagerr,
        Whitecoin,
        Wincoin,
        XUEZ,
        Ycash,
        Zcash,
        ZClassic,
        Zetacoin,
        ZooBC
    };

    var cryptocurrencies = /*#__PURE__*/Object.freeze({
        __proto__: null,
        ICryptocurrency: ICryptocurrency,
        Adcoin: Adcoin,
        Anon: Anon,
        Argoneum: Argoneum,
        Artax: Artax,
        Aryacoin: Aryacoin,
        Asiacoin: Asiacoin,
        Auroracoin: Auroracoin,
        Avian: Avian,
        Axe: Axe,
        Bata: Bata,
        BeetleCoin: BeetleCoin,
        BelaCoin: BelaCoin,
        Bismuth: Bismuth,
        BitCloud: BitCloud,
        Bitcoin: Bitcoin,
        BitcoinAtom: BitcoinAtom,
        BitcoinGold: BitcoinGold,
        BitcoinGreen: BitcoinGreen,
        BitcoinPlus: BitcoinPlus,
        BitcoinPrivate: BitcoinPrivate,
        BitcoinSV: BitcoinSV,
        BitcoinZ: BitcoinZ,
        Bitcore: Bitcore,
        BitSend: BitSend,
        Blackcoin: Blackcoin,
        Blocknode: Blocknode,
        BlockStamp: BlockStamp,
        Bolivarcoin: Bolivarcoin,
        BritCoin: BritCoin,
        CanadaeCoin: CanadaeCoin,
        Cannacoin: Cannacoin,
        Clams: Clams,
        ClubCoin: ClubCoin,
        Compcoin: Compcoin,
        CPUChain: CPUChain,
        CranePay: CranePay,
        Crave: Crave,
        Dash: Dash,
        DeepOnion: DeepOnion,
        Defcoin: Defcoin,
        Denarius: Denarius,
        Diamond: Diamond,
        DigiByte: DigiByte,
        Digitalcoin: Digitalcoin,
        Divi: Divi,
        Dogecoin: Dogecoin,
        Ecoin: Ecoin,
        EDRCoin: EDRCoin,
        eGulden: eGulden,
        Einsteinium: Einsteinium,
        Elastos: Elastos,
        Energi: Energi,
        EuropeCoin: EuropeCoin,
        Evrmore: Evrmore,
        ExclusiveCoin: ExclusiveCoin,
        Feathercoin: Feathercoin,
        Firo: Firo,
        Firstcoin: Firstcoin,
        FIX: FIX,
        Flashcoin: Flashcoin,
        Flux: Flux,
        Foxdcoin: Foxdcoin,
        FujiCoin: FujiCoin,
        GameCredits: GameCredits,
        GCRCoin: GCRCoin,
        GoByte: GoByte,
        Gridcoin: Gridcoin,
        GroestlCoin: GroestlCoin,
        Gulden: Gulden,
        Helleniccoin: Helleniccoin,
        Hempcoin: Hempcoin,
        Horizen: Horizen,
        Hush: Hush,
        InsaneCoin: InsaneCoin,
        InternetOfPeople: InternetOfPeople,
        IXCoin: IXCoin,
        Jumbucks: Jumbucks,
        Kobocoin: Kobocoin,
        Komodo: Komodo,
        Landcoin: Landcoin,
        LBRYCredits: LBRYCredits,
        Linx: Linx,
        Litecoin: Litecoin,
        LitecoinCash: LitecoinCash,
        LitecoinZ: LitecoinZ,
        Lkrcoin: Lkrcoin,
        Lynx: Lynx,
        Mazacoin: Mazacoin,
        Megacoin: Megacoin,
        Minexcoin: Minexcoin,
        Monacoin: Monacoin,
        Monk: Monk,
        Myriadcoin: Myriadcoin,
        Namecoin: Namecoin,
        Navcoin: Navcoin,
        Neblio: Neblio,
        Neoscoin: Neoscoin,
        Neurocoin: Neurocoin,
        NewYorkCoin: NewYorkCoin,
        NIX: NIX,
        Novacoin: Novacoin,
        NuBits: NuBits,
        NuShares: NuShares,
        OKCash: OKCash,
        Omni: Omni,
        Onix: Onix,
        Particl: Particl,
        Peercoin: Peercoin,
        Pesobit: Pesobit,
        Phore: Phore,
        Pinkcoin: Pinkcoin,
        Pivx: Pivx,
        PoSWCoin: PoSWCoin,
        Potcoin: Potcoin,
        ProjectCoin: ProjectCoin,
        Putincoin: Putincoin,
        Qtum: Qtum,
        Rapids: Rapids,
        Ravencoin: Ravencoin,
        Reddcoin: Reddcoin,
        Ripple: Ripple,
        Ritocoin: Ritocoin,
        RSK: RSK,
        Rubycoin: Rubycoin,
        Safecoin: Safecoin,
        Saluscoin: Saluscoin,
        Scribe: Scribe,
        ShadowCash: ShadowCash,
        Slimcoin: Slimcoin,
        Smileycoin: Smileycoin,
        Solarcoin: Solarcoin,
        Stash: Stash,
        Stratis: Stratis,
        Sugarchain: Sugarchain,
        Syscoin: Syscoin,
        ThoughtAI: ThoughtAI,
        TOACoin: TOACoin,
        Triangles: Triangles,
        TWINS: TWINS,
        UltimateSecureCash: UltimateSecureCash,
        Unobtanium: Unobtanium,
        Vcash: Vcash,
        Verge: Verge,
        Vertcoin: Vertcoin,
        Viacoin: Viacoin,
        Vivo: Vivo,
        Voxels: Voxels,
        VirtualCash: VirtualCash,
        Wagerr: Wagerr,
        Whitecoin: Whitecoin,
        Wincoin: Wincoin,
        XUEZ: XUEZ,
        Ycash: Ycash,
        Zcash: Zcash,
        ZClassic: ZClassic,
        Zetacoin: Zetacoin,
        ZooBC: ZooBC,
        CRYPTOCURRENCIES: CRYPTOCURRENCIES
    });

    const crypto = typeof globalThis === 'object' && 'crypto' in globalThis ? globalThis.crypto : undefined;

    /**
     * Utilities for hex, bytes, CSPRNG.
     * @module
     */
    /** Checks if something is Uint8Array. Be careful: nodejs Buffer will return true. */
    function isBytes$1(a) {
        return a instanceof Uint8Array || (ArrayBuffer.isView(a) && a.constructor.name === 'Uint8Array');
    }
    /** Asserts something is positive integer. */
    function anumber(n) {
        if (!Number.isSafeInteger(n) || n < 0)
            throw new Error('positive integer expected, got ' + n);
    }
    /** Asserts something is Uint8Array. */
    function abytes$1(b, ...lengths) {
        if (!isBytes$1(b))
            throw new Error('Uint8Array expected');
        if (lengths.length > 0 && !lengths.includes(b.length))
            throw new Error('Uint8Array expected of length ' + lengths + ', got length=' + b.length);
    }
    /** Asserts something is hash */
    function ahash(h) {
        if (typeof h !== 'function' || typeof h.create !== 'function')
            throw new Error('Hash should be wrapped by utils.createHasher');
        anumber(h.outputLen);
        anumber(h.blockLen);
    }
    /** Asserts a hash instance has not been destroyed / finished */
    function aexists(instance, checkFinished = true) {
        if (instance.destroyed)
            throw new Error('Hash instance has been destroyed');
        if (checkFinished && instance.finished)
            throw new Error('Hash#digest() has already been called');
    }
    /** Asserts output is properly-sized byte array */
    function aoutput(out, instance) {
        abytes$1(out);
        const min = instance.outputLen;
        if (out.length < min) {
            throw new Error('digestInto() expects output buffer of length at least ' + min);
        }
    }
    /** Cast u8 / u16 / u32 to u32. */
    function u32$1(arr) {
        return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
    }
    /** Zeroize a byte array. Warning: JS provides no guarantees. */
    function clean$1(...arrays) {
        for (let i = 0; i < arrays.length; i++) {
            arrays[i].fill(0);
        }
    }
    /** Create DataView of an array for easy byte-level manipulation. */
    function createView(arr) {
        return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
    }
    /** The rotate right (circular right shift) operation for uint32 */
    function rotr(word, shift) {
        return (word << (32 - shift)) | (word >>> shift);
    }
    /** The rotate left (circular left shift) operation for uint32 */
    function rotl(word, shift) {
        return (word << shift) | ((word >>> (32 - shift)) >>> 0);
    }
    /** Is current platform little-endian? Most are. Big-Endian platform: IBM */
    const isLE$1 = /* @__PURE__ */ (() => new Uint8Array(new Uint32Array([0x11223344]).buffer)[0] === 0x44)();
    /** The byte swap operation for uint32 */
    function byteSwap(word) {
        return (((word << 24) & 0xff000000) |
            ((word << 8) & 0xff0000) |
            ((word >>> 8) & 0xff00) |
            ((word >>> 24) & 0xff));
    }
    /** In place byte swap for Uint32Array */
    function byteSwap32(arr) {
        for (let i = 0; i < arr.length; i++) {
            arr[i] = byteSwap(arr[i]);
        }
        return arr;
    }
    const swap32IfBE = isLE$1
        ? (u) => u
        : byteSwap32;
    // Built-in hex conversion https://caniuse.com/mdn-javascript_builtins_uint8array_fromhex
    const hasHexBuiltin = /* @__PURE__ */ (() => 
    // @ts-ignore
    typeof Uint8Array.from([]).toHex === 'function' && typeof Uint8Array.fromHex === 'function')();
    // Array where index 0xf0 (240) is mapped to string 'f0'
    const hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, '0'));
    /**
     * Convert byte array to hex string. Uses built-in function, when available.
     * @example bytesToHex(Uint8Array.from([0xca, 0xfe, 0x01, 0x23])) // 'cafe0123'
     */
    function bytesToHex(bytes) {
        abytes$1(bytes);
        // @ts-ignore
        if (hasHexBuiltin)
            return bytes.toHex();
        // pre-caching improves the speed 6x
        let hex = '';
        for (let i = 0; i < bytes.length; i++) {
            hex += hexes[bytes[i]];
        }
        return hex;
    }
    // We use optimized technique to convert hex string to byte array
    const asciis = { _0: 48, _9: 57, A: 65, F: 70, a: 97, f: 102 };
    function asciiToBase16(ch) {
        if (ch >= asciis._0 && ch <= asciis._9)
            return ch - asciis._0; // '2' => 50-48
        if (ch >= asciis.A && ch <= asciis.F)
            return ch - (asciis.A - 10); // 'B' => 66-(65-10)
        if (ch >= asciis.a && ch <= asciis.f)
            return ch - (asciis.a - 10); // 'b' => 98-(97-10)
        return;
    }
    /**
     * Convert hex string to byte array. Uses built-in function, when available.
     * @example hexToBytes('cafe0123') // Uint8Array.from([0xca, 0xfe, 0x01, 0x23])
     */
    function hexToBytes(hex) {
        if (typeof hex !== 'string')
            throw new Error('hex string expected, got ' + typeof hex);
        // @ts-ignore
        if (hasHexBuiltin)
            return Uint8Array.fromHex(hex);
        const hl = hex.length;
        const al = hl / 2;
        if (hl % 2)
            throw new Error('hex string expected, got unpadded hex of length ' + hl);
        const array = new Uint8Array(al);
        for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
            const n1 = asciiToBase16(hex.charCodeAt(hi));
            const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
            if (n1 === undefined || n2 === undefined) {
                const char = hex[hi] + hex[hi + 1];
                throw new Error('hex string expected, got non-hex character "' + char + '" at index ' + hi);
            }
            array[ai] = n1 * 16 + n2; // multiply first octet, e.g. 'a3' => 10*16+3 => 160 + 3 => 163
        }
        return array;
    }
    /**
     * There is no setImmediate in browser and setTimeout is slow.
     * Call of async fn will return Promise, which will be fullfiled only on
     * next scheduler queue processing step and this is exactly what we need.
     */
    const nextTick = async () => { };
    /** Returns control to thread each 'tick' ms to avoid blocking. */
    async function asyncLoop(iters, tick, cb) {
        let ts = Date.now();
        for (let i = 0; i < iters; i++) {
            cb(i);
            // Date.now() is not monotonic, so in case if clock goes backwards we return return control too
            const diff = Date.now() - ts;
            if (diff >= 0 && diff < tick)
                continue;
            await nextTick();
            ts += diff;
        }
    }
    /**
     * Converts string to bytes using UTF8 encoding.
     * @example utf8ToBytes('abc') // Uint8Array.from([97, 98, 99])
     */
    function utf8ToBytes(str) {
        if (typeof str !== 'string')
            throw new Error('string expected');
        return new Uint8Array(new TextEncoder().encode(str)); // https://bugzil.la/1681809
    }
    /**
     * Normalizes (non-hex) string or Uint8Array to Uint8Array.
     * Warning: when Uint8Array is passed, it would NOT get copied.
     * Keep in mind for future mutable operations.
     */
    function toBytes(data) {
        if (typeof data === 'string')
            data = utf8ToBytes(data);
        abytes$1(data);
        return data;
    }
    /**
     * Helper for KDFs: consumes uint8array or string.
     * When string is passed, does utf8 decoding, using TextDecoder.
     */
    function kdfInputToBytes(data) {
        if (typeof data === 'string')
            data = utf8ToBytes(data);
        abytes$1(data);
        return data;
    }
    /** Copies several Uint8Arrays into one. */
    function concatBytes$1(...arrays) {
        let sum = 0;
        for (let i = 0; i < arrays.length; i++) {
            const a = arrays[i];
            abytes$1(a);
            sum += a.length;
        }
        const res = new Uint8Array(sum);
        for (let i = 0, pad = 0; i < arrays.length; i++) {
            const a = arrays[i];
            res.set(a, pad);
            pad += a.length;
        }
        return res;
    }
    function checkOpts(defaults, opts) {
        if (opts !== undefined && {}.toString.call(opts) !== '[object Object]')
            throw new Error('options should be object or undefined');
        const merged = Object.assign(defaults, opts);
        return merged;
    }
    /** For runtime check if class implements interface */
    class Hash {
    }
    /** Wraps hash function, creating an interface on top of it */
    function createHasher(hashCons) {
        const hashC = (msg) => hashCons().update(toBytes(msg)).digest();
        const tmp = hashCons();
        hashC.outputLen = tmp.outputLen;
        hashC.blockLen = tmp.blockLen;
        hashC.create = () => hashCons();
        return hashC;
    }
    /** Cryptographically secure PRNG. Uses internal OS-level `crypto.getRandomValues`. */
    function randomBytes(bytesLength = 32) {
        if (crypto && typeof crypto.getRandomValues === 'function') {
            return crypto.getRandomValues(new Uint8Array(bytesLength));
        }
        // Legacy Node.js compatibility
        if (crypto && typeof crypto.randomBytes === 'function') {
            return Uint8Array.from(crypto.randomBytes(bytesLength));
        }
        throw new Error('crypto.getRandomValues must be defined');
    }

    /**
     * Utilities for hex, bytes, CSPRNG.
     * @module
     */
    /*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */
    /** Checks if something is Uint8Array. Be careful: nodejs Buffer will return true. */
    function isBytes(a) {
        return a instanceof Uint8Array || (ArrayBuffer.isView(a) && a.constructor.name === 'Uint8Array');
    }
    /** Asserts something is Uint8Array. */
    function abytes(b, ...lengths) {
        if (!isBytes(b))
            throw new Error('Uint8Array expected');
        if (lengths.length > 0 && !lengths.includes(b.length))
            throw new Error('Uint8Array expected of length ' + lengths + ', got length=' + b.length);
    }
    /** Cast u8 / u16 / u32 to u32. */
    function u32(arr) {
        return new Uint32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
    }
    /** Zeroize a byte array. Warning: JS provides no guarantees. */
    function clean(...arrays) {
        for (let i = 0; i < arrays.length; i++) {
            arrays[i].fill(0);
        }
    }
    /** Is current platform little-endian? Most are. Big-Endian platform: IBM */
    const isLE = /* @__PURE__ */ (() => new Uint8Array(new Uint32Array([0x11223344]).buffer)[0] === 0x44)();
    /**
     * Checks if two U8A use same underlying buffer and overlaps.
     * This is invalid and can corrupt data.
     */
    function overlapBytes(a, b) {
        return (a.buffer === b.buffer && // best we can do, may fail with an obscure Proxy
            a.byteOffset < b.byteOffset + b.byteLength && // a starts before b end
            b.byteOffset < a.byteOffset + a.byteLength // b starts before a end
        );
    }
    /**
     * If input and output overlap and input starts before output, we will overwrite end of input before
     * we start processing it, so this is not supported for most ciphers (except chacha/salse, which designed with this)
     */
    function complexOverlapBytes(input, output) {
        // This is very cursed. It works somehow, but I'm completely unsure,
        // reasoning about overlapping aligned windows is very hard.
        if (overlapBytes(input, output) && input.byteOffset < output.byteOffset)
            throw new Error('complex overlap of input and output is not supported');
    }
    /**
     * Wraps a cipher: validates args, ensures encrypt() can only be called once.
     * @__NO_SIDE_EFFECTS__
     */
    const wrapCipher = (params, constructor) => {
        function wrappedCipher(key, ...args) {
            // Validate key
            abytes(key);
            // Big-Endian hardware is rare. Just in case someone still decides to run ciphers:
            if (!isLE)
                throw new Error('Non little-endian hardware is not yet supported');
            // Validate nonce if nonceLength is present
            if (params.nonceLength !== undefined) {
                const nonce = args[0];
                if (!nonce)
                    throw new Error('nonce / iv required');
                if (params.varSizeNonce)
                    abytes(nonce);
                else
                    abytes(nonce, params.nonceLength);
            }
            // Validate AAD if tagLength present
            const tagl = params.tagLength;
            if (tagl && args[1] !== undefined) {
                abytes(args[1]);
            }
            const cipher = constructor(key, ...args);
            const checkOutput = (fnLength, output) => {
                if (output !== undefined) {
                    if (fnLength !== 2)
                        throw new Error('cipher output not supported');
                    abytes(output);
                }
            };
            // Create wrapped cipher with validation and single-use encryption
            let called = false;
            const wrCipher = {
                encrypt(data, output) {
                    if (called)
                        throw new Error('cannot encrypt() twice with same key + nonce');
                    called = true;
                    abytes(data);
                    checkOutput(cipher.encrypt.length, output);
                    return cipher.encrypt(data, output);
                },
                decrypt(data, output) {
                    abytes(data);
                    if (tagl && data.length < tagl)
                        throw new Error('invalid ciphertext length: smaller than tagLength=' + tagl);
                    checkOutput(cipher.decrypt.length, output);
                    return cipher.decrypt(data, output);
                },
            };
            return wrCipher;
        }
        Object.assign(wrappedCipher, params);
        return wrappedCipher;
    };
    /**
     * By default, returns u8a of length.
     * When out is available, it checks it for validity and uses it.
     */
    function getOutput(expectedLength, out, onlyAligned = true) {
        if (out === undefined)
            return new Uint8Array(expectedLength);
        if (out.length !== expectedLength)
            throw new Error('invalid output length, expected ' + expectedLength + ', got: ' + out.length);
        if (onlyAligned && !isAligned32(out))
            throw new Error('invalid output, must be aligned');
        return out;
    }
    // Is byte array aligned to 4 byte offset (u32)?
    function isAligned32(bytes) {
        return bytes.byteOffset % 4 === 0;
    }
    // copy bytes to new u8a (aligned). Because Buffer.slice is broken.
    function copyBytes(bytes) {
        return Uint8Array.from(bytes);
    }

    /**
     * [AES](https://en.wikipedia.org/wiki/Advanced_Encryption_Standard)
     * a.k.a. Advanced Encryption Standard
     * is a variant of Rijndael block cipher, standardized by NIST in 2001.
     * We provide the fastest available pure JS implementation.
     *
     * Data is split into 128-bit blocks. Encrypted in 10/12/14 rounds (128/192/256 bits). In every round:
     * 1. **S-box**, table substitution
     * 2. **Shift rows**, cyclic shift left of all rows of data array
     * 3. **Mix columns**, multiplying every column by fixed polynomial
     * 4. **Add round key**, round_key xor i-th column of array
     *
     * Check out [FIPS-197](https://csrc.nist.gov/files/pubs/fips/197/final/docs/fips-197.pdf)
     * and [original proposal](https://csrc.nist.gov/csrc/media/projects/cryptographic-standards-and-guidelines/documents/aes-development/rijndael-ammended.pdf)
     * @module
     */
    const BLOCK_SIZE = 16;
    const POLY = 0x11b; // 1 + x + x**3 + x**4 + x**8
    // TODO: remove multiplication, binary ops only
    function mul2(n) {
        return (n << 1) ^ (POLY & -(n >> 7));
    }
    function mul(a, b) {
        let res = 0;
        for (; b > 0; b >>= 1) {
            // Montgomery ladder
            res ^= a & -(b & 1); // if (b&1) res ^=a (but const-time).
            a = mul2(a); // a = 2*a
        }
        return res;
    }
    // AES S-box is generated using finite field inversion,
    // an affine transform, and xor of a constant 0x63.
    const sbox = /* @__PURE__ */ (() => {
        const t = new Uint8Array(256);
        for (let i = 0, x = 1; i < 256; i++, x ^= mul2(x))
            t[i] = x;
        const box = new Uint8Array(256);
        box[0] = 0x63; // first elm
        for (let i = 0; i < 255; i++) {
            let x = t[255 - i];
            x |= x << 8;
            box[t[i]] = (x ^ (x >> 4) ^ (x >> 5) ^ (x >> 6) ^ (x >> 7) ^ 0x63) & 0xff;
        }
        clean(t);
        return box;
    })();
    // Inverted S-box
    const invSbox = /* @__PURE__ */ sbox.map((_, j) => sbox.indexOf(j));
    // Rotate u32 by 8
    const rotr32_8 = (n) => (n << 24) | (n >>> 8);
    const rotl32_8 = (n) => (n << 8) | (n >>> 24);
    // T-table is optimization suggested in 5.2 of original proposal (missed from FIPS-197). Changes:
    // - LE instead of BE
    // - bigger tables: T0 and T1 are merged into T01 table and T2 & T3 into T23;
    //   so index is u16, instead of u8. This speeds up things, unexpectedly
    function genTtable(sbox, fn) {
        if (sbox.length !== 256)
            throw new Error('Wrong sbox length');
        const T0 = new Uint32Array(256).map((_, j) => fn(sbox[j]));
        const T1 = T0.map(rotl32_8);
        const T2 = T1.map(rotl32_8);
        const T3 = T2.map(rotl32_8);
        const T01 = new Uint32Array(256 * 256);
        const T23 = new Uint32Array(256 * 256);
        const sbox2 = new Uint16Array(256 * 256);
        for (let i = 0; i < 256; i++) {
            for (let j = 0; j < 256; j++) {
                const idx = i * 256 + j;
                T01[idx] = T0[i] ^ T1[j];
                T23[idx] = T2[i] ^ T3[j];
                sbox2[idx] = (sbox[i] << 8) | sbox[j];
            }
        }
        return { sbox, sbox2, T0, T1, T2, T3, T01, T23 };
    }
    const tableEncoding = /* @__PURE__ */ genTtable(sbox, (s) => (mul(s, 3) << 24) | (s << 16) | (s << 8) | mul(s, 2));
    const tableDecoding = /* @__PURE__ */ genTtable(invSbox, (s) => (mul(s, 11) << 24) | (mul(s, 13) << 16) | (mul(s, 9) << 8) | mul(s, 14));
    const xPowers = /* @__PURE__ */ (() => {
        const p = new Uint8Array(16);
        for (let i = 0, x = 1; i < 16; i++, x = mul2(x))
            p[i] = x;
        return p;
    })();
    /** Key expansion used in CTR. */
    function expandKeyLE(key) {
        abytes(key);
        const len = key.length;
        if (![16, 24, 32].includes(len))
            throw new Error('aes: invalid key size, should be 16, 24 or 32, got ' + len);
        const { sbox2 } = tableEncoding;
        const toClean = [];
        if (!isAligned32(key))
            toClean.push((key = copyBytes(key)));
        const k32 = u32(key);
        const Nk = k32.length;
        const subByte = (n) => applySbox(sbox2, n, n, n, n);
        const xk = new Uint32Array(len + 28); // expanded key
        xk.set(k32);
        // 4.3.1 Key expansion
        for (let i = Nk; i < xk.length; i++) {
            let t = xk[i - 1];
            if (i % Nk === 0)
                t = subByte(rotr32_8(t)) ^ xPowers[i / Nk - 1];
            else if (Nk > 6 && i % Nk === 4)
                t = subByte(t);
            xk[i] = xk[i - Nk] ^ t;
        }
        clean(...toClean);
        return xk;
    }
    function expandKeyDecLE(key) {
        const encKey = expandKeyLE(key);
        const xk = encKey.slice();
        const Nk = encKey.length;
        const { sbox2 } = tableEncoding;
        const { T0, T1, T2, T3 } = tableDecoding;
        // Inverse key by chunks of 4 (rounds)
        for (let i = 0; i < Nk; i += 4) {
            for (let j = 0; j < 4; j++)
                xk[i + j] = encKey[Nk - i - 4 + j];
        }
        clean(encKey);
        // apply InvMixColumn except first & last round
        for (let i = 4; i < Nk - 4; i++) {
            const x = xk[i];
            const w = applySbox(sbox2, x, x, x, x);
            xk[i] = T0[w & 0xff] ^ T1[(w >>> 8) & 0xff] ^ T2[(w >>> 16) & 0xff] ^ T3[w >>> 24];
        }
        return xk;
    }
    // Apply tables
    function apply0123(T01, T23, s0, s1, s2, s3) {
        return (T01[((s0 << 8) & 0xff00) | ((s1 >>> 8) & 0xff)] ^
            T23[((s2 >>> 8) & 0xff00) | ((s3 >>> 24) & 0xff)]);
    }
    function applySbox(sbox2, s0, s1, s2, s3) {
        return (sbox2[(s0 & 0xff) | (s1 & 0xff00)] |
            (sbox2[((s2 >>> 16) & 0xff) | ((s3 >>> 16) & 0xff00)] << 16));
    }
    function encrypt(xk, s0, s1, s2, s3) {
        const { sbox2, T01, T23 } = tableEncoding;
        let k = 0;
        (s0 ^= xk[k++]), (s1 ^= xk[k++]), (s2 ^= xk[k++]), (s3 ^= xk[k++]);
        const rounds = xk.length / 4 - 2;
        for (let i = 0; i < rounds; i++) {
            const t0 = xk[k++] ^ apply0123(T01, T23, s0, s1, s2, s3);
            const t1 = xk[k++] ^ apply0123(T01, T23, s1, s2, s3, s0);
            const t2 = xk[k++] ^ apply0123(T01, T23, s2, s3, s0, s1);
            const t3 = xk[k++] ^ apply0123(T01, T23, s3, s0, s1, s2);
            (s0 = t0), (s1 = t1), (s2 = t2), (s3 = t3);
        }
        // last round (without mixcolumns, so using SBOX2 table)
        const t0 = xk[k++] ^ applySbox(sbox2, s0, s1, s2, s3);
        const t1 = xk[k++] ^ applySbox(sbox2, s1, s2, s3, s0);
        const t2 = xk[k++] ^ applySbox(sbox2, s2, s3, s0, s1);
        const t3 = xk[k++] ^ applySbox(sbox2, s3, s0, s1, s2);
        return { s0: t0, s1: t1, s2: t2, s3: t3 };
    }
    // Can't be merged with encrypt: arg positions for apply0123 / applySbox are different
    function decrypt(xk, s0, s1, s2, s3) {
        const { sbox2, T01, T23 } = tableDecoding;
        let k = 0;
        (s0 ^= xk[k++]), (s1 ^= xk[k++]), (s2 ^= xk[k++]), (s3 ^= xk[k++]);
        const rounds = xk.length / 4 - 2;
        for (let i = 0; i < rounds; i++) {
            const t0 = xk[k++] ^ apply0123(T01, T23, s0, s3, s2, s1);
            const t1 = xk[k++] ^ apply0123(T01, T23, s1, s0, s3, s2);
            const t2 = xk[k++] ^ apply0123(T01, T23, s2, s1, s0, s3);
            const t3 = xk[k++] ^ apply0123(T01, T23, s3, s2, s1, s0);
            (s0 = t0), (s1 = t1), (s2 = t2), (s3 = t3);
        }
        // Last round
        const t0 = xk[k++] ^ applySbox(sbox2, s0, s3, s2, s1);
        const t1 = xk[k++] ^ applySbox(sbox2, s1, s0, s3, s2);
        const t2 = xk[k++] ^ applySbox(sbox2, s2, s1, s0, s3);
        const t3 = xk[k++] ^ applySbox(sbox2, s3, s2, s1, s0);
        return { s0: t0, s1: t1, s2: t2, s3: t3 };
    }
    function validateBlockDecrypt(data) {
        abytes(data);
        if (data.length % BLOCK_SIZE !== 0) {
            throw new Error('aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size ' + BLOCK_SIZE);
        }
    }
    function validateBlockEncrypt(plaintext, pcks5, dst) {
        abytes(plaintext);
        let outLen = plaintext.length;
        const remaining = outLen % BLOCK_SIZE;
        if (!pcks5 && remaining !== 0)
            throw new Error('aec/(cbc-ecb): unpadded plaintext with disabled padding');
        if (!isAligned32(plaintext))
            plaintext = copyBytes(plaintext);
        const b = u32(plaintext);
        if (pcks5) {
            let left = BLOCK_SIZE - remaining;
            if (!left)
                left = BLOCK_SIZE; // if no bytes left, create empty padding block
            outLen = outLen + left;
        }
        dst = getOutput(outLen, dst);
        complexOverlapBytes(plaintext, dst);
        const o = u32(dst);
        return { b, o, out: dst };
    }
    function validatePCKS(data, pcks5) {
        if (!pcks5)
            return data;
        const len = data.length;
        if (!len)
            throw new Error('aes/pcks5: empty ciphertext not allowed');
        const lastByte = data[len - 1];
        if (lastByte <= 0 || lastByte > 16)
            throw new Error('aes/pcks5: wrong padding');
        const out = data.subarray(0, -lastByte);
        for (let i = 0; i < lastByte; i++)
            if (data[len - i - 1] !== lastByte)
                throw new Error('aes/pcks5: wrong padding');
        return out;
    }
    function padPCKS(left) {
        const tmp = new Uint8Array(16);
        const tmp32 = u32(tmp);
        tmp.set(left);
        const paddingByte = BLOCK_SIZE - left.length;
        for (let i = BLOCK_SIZE - paddingByte; i < BLOCK_SIZE; i++)
            tmp[i] = paddingByte;
        return tmp32;
    }
    /**
     * ECB: Electronic CodeBook. Simple deterministic replacement.
     * Dangerous: always map x to y. See [AES Penguin](https://words.filippo.io/the-ecb-penguin/).
     */
    const ecb = /* @__PURE__ */ wrapCipher({ blockSize: 16 }, function aesecb(key, opts = {}) {
        const pcks5 = !opts.disablePadding;
        return {
            encrypt(plaintext, dst) {
                const { b, o, out: _out } = validateBlockEncrypt(plaintext, pcks5, dst);
                const xk = expandKeyLE(key);
                let i = 0;
                for (; i + 4 <= b.length;) {
                    const { s0, s1, s2, s3 } = encrypt(xk, b[i + 0], b[i + 1], b[i + 2], b[i + 3]);
                    (o[i++] = s0), (o[i++] = s1), (o[i++] = s2), (o[i++] = s3);
                }
                if (pcks5) {
                    const tmp32 = padPCKS(plaintext.subarray(i * 4));
                    const { s0, s1, s2, s3 } = encrypt(xk, tmp32[0], tmp32[1], tmp32[2], tmp32[3]);
                    (o[i++] = s0), (o[i++] = s1), (o[i++] = s2), (o[i++] = s3);
                }
                clean(xk);
                return _out;
            },
            decrypt(ciphertext, dst) {
                validateBlockDecrypt(ciphertext);
                const xk = expandKeyDecLE(key);
                dst = getOutput(ciphertext.length, dst);
                const toClean = [xk];
                if (!isAligned32(ciphertext))
                    toClean.push((ciphertext = copyBytes(ciphertext)));
                complexOverlapBytes(ciphertext, dst);
                const b = u32(ciphertext);
                const o = u32(dst);
                for (let i = 0; i + 4 <= b.length;) {
                    const { s0, s1, s2, s3 } = decrypt(xk, b[i + 0], b[i + 1], b[i + 2], b[i + 3]);
                    (o[i++] = s0), (o[i++] = s1), (o[i++] = s2), (o[i++] = s3);
                }
                clean(...toClean);
                return validatePCKS(dst, pcks5);
            },
        };
    });

    /**
     * Internal Merkle-Damgard hash utils.
     * @module
     */
    /** Polyfill for Safari 14. https://caniuse.com/mdn-javascript_builtins_dataview_setbiguint64 */
    function setBigUint64(view, byteOffset, value, isLE) {
        if (typeof view.setBigUint64 === 'function')
            return view.setBigUint64(byteOffset, value, isLE);
        const _32n = BigInt(32);
        const _u32_max = BigInt(0xffffffff);
        const wh = Number((value >> _32n) & _u32_max);
        const wl = Number(value & _u32_max);
        const h = isLE ? 4 : 0;
        const l = isLE ? 0 : 4;
        view.setUint32(byteOffset + h, wh, isLE);
        view.setUint32(byteOffset + l, wl, isLE);
    }
    /** Choice: a ? b : c */
    function Chi(a, b, c) {
        return (a & b) ^ (~a & c);
    }
    /** Majority function, true if any two inputs is true. */
    function Maj(a, b, c) {
        return (a & b) ^ (a & c) ^ (b & c);
    }
    /**
     * Merkle-Damgard hash construction base class.
     * Could be used to create MD5, RIPEMD, SHA1, SHA2.
     */
    class HashMD extends Hash {
        constructor(blockLen, outputLen, padOffset, isLE) {
            super();
            this.finished = false;
            this.length = 0;
            this.pos = 0;
            this.destroyed = false;
            this.blockLen = blockLen;
            this.outputLen = outputLen;
            this.padOffset = padOffset;
            this.isLE = isLE;
            this.buffer = new Uint8Array(blockLen);
            this.view = createView(this.buffer);
        }
        update(data) {
            aexists(this);
            data = toBytes(data);
            abytes$1(data);
            const { view, buffer, blockLen } = this;
            const len = data.length;
            for (let pos = 0; pos < len;) {
                const take = Math.min(blockLen - this.pos, len - pos);
                // Fast path: we have at least one block in input, cast it to view and process
                if (take === blockLen) {
                    const dataView = createView(data);
                    for (; blockLen <= len - pos; pos += blockLen)
                        this.process(dataView, pos);
                    continue;
                }
                buffer.set(data.subarray(pos, pos + take), this.pos);
                this.pos += take;
                pos += take;
                if (this.pos === blockLen) {
                    this.process(view, 0);
                    this.pos = 0;
                }
            }
            this.length += data.length;
            this.roundClean();
            return this;
        }
        digestInto(out) {
            aexists(this);
            aoutput(out, this);
            this.finished = true;
            // Padding
            // We can avoid allocation of buffer for padding completely if it
            // was previously not allocated here. But it won't change performance.
            const { buffer, view, blockLen, isLE } = this;
            let { pos } = this;
            // append the bit '1' to the message
            buffer[pos++] = 0b10000000;
            clean$1(this.buffer.subarray(pos));
            // we have less than padOffset left in buffer, so we cannot put length in
            // current block, need process it and pad again
            if (this.padOffset > blockLen - pos) {
                this.process(view, 0);
                pos = 0;
            }
            // Pad until full block byte with zeros
            for (let i = pos; i < blockLen; i++)
                buffer[i] = 0;
            // Note: sha512 requires length to be 128bit integer, but length in JS will overflow before that
            // You need to write around 2 exabytes (u64_max / 8 / (1024**6)) for this to happen.
            // So we just write lowest 64 bits of that value.
            setBigUint64(view, blockLen - 8, BigInt(this.length * 8), isLE);
            this.process(view, 0);
            const oview = createView(out);
            const len = this.outputLen;
            // NOTE: we do division by 4 later, which should be fused in single op with modulo by JIT
            if (len % 4)
                throw new Error('_sha2: outputLen should be aligned to 32bit');
            const outLen = len / 4;
            const state = this.get();
            if (outLen > state.length)
                throw new Error('_sha2: outputLen bigger than state');
            for (let i = 0; i < outLen; i++)
                oview.setUint32(4 * i, state[i], isLE);
        }
        digest() {
            const { buffer, outputLen } = this;
            this.digestInto(buffer);
            const res = buffer.slice(0, outputLen);
            this.destroy();
            return res;
        }
        _cloneInto(to) {
            to || (to = new this.constructor());
            to.set(...this.get());
            const { blockLen, buffer, length, finished, destroyed, pos } = this;
            to.destroyed = destroyed;
            to.finished = finished;
            to.length = length;
            to.pos = pos;
            if (length % blockLen)
                to.buffer.set(buffer);
            return to;
        }
        clone() {
            return this._cloneInto();
        }
    }
    /**
     * Initial SHA-2 state: fractional parts of square roots of first 16 primes 2..53.
     * Check out `test/misc/sha2-gen-iv.js` for recomputation guide.
     */
    /** Initial SHA256 state. Bits 0..32 of frac part of sqrt of primes 2..19 */
    const SHA256_IV = /* @__PURE__ */ Uint32Array.from([
        0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ]);
    /** Initial SHA512 state. Bits 0..64 of frac part of sqrt of primes 2..19 */
    const SHA512_IV = /* @__PURE__ */ Uint32Array.from([
        0x6a09e667, 0xf3bcc908, 0xbb67ae85, 0x84caa73b, 0x3c6ef372, 0xfe94f82b, 0xa54ff53a, 0x5f1d36f1,
        0x510e527f, 0xade682d1, 0x9b05688c, 0x2b3e6c1f, 0x1f83d9ab, 0xfb41bd6b, 0x5be0cd19, 0x137e2179,
    ]);

    /**

    SHA1 (RFC 3174), MD5 (RFC 1321) and RIPEMD160 (RFC 2286) legacy, weak hash functions.
    Don't use them in a new protocol. What "weak" means:

    - Collisions can be made with 2^18 effort in MD5, 2^60 in SHA1, 2^80 in RIPEMD160.
    - No practical pre-image attacks (only theoretical, 2^123.4)
    - HMAC seems kinda ok: https://datatracker.ietf.org/doc/html/rfc6151
     * @module
     */
    // RIPEMD-160
    const Rho160 = /* @__PURE__ */ Uint8Array.from([
        7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8,
    ]);
    const Id160 = /* @__PURE__ */ (() => Uint8Array.from(new Array(16).fill(0).map((_, i) => i)))();
    const Pi160 = /* @__PURE__ */ (() => Id160.map((i) => (9 * i + 5) % 16))();
    const idxLR = /* @__PURE__ */ (() => {
        const L = [Id160];
        const R = [Pi160];
        const res = [L, R];
        for (let i = 0; i < 4; i++)
            for (let j of res)
                j.push(j[i].map((k) => Rho160[k]));
        return res;
    })();
    const idxL = /* @__PURE__ */ (() => idxLR[0])();
    const idxR = /* @__PURE__ */ (() => idxLR[1])();
    // const [idxL, idxR] = idxLR;
    const shifts160 = /* @__PURE__ */ [
        [11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8],
        [12, 13, 11, 15, 6, 9, 9, 7, 12, 15, 11, 13, 7, 8, 7, 7],
        [13, 15, 14, 11, 7, 7, 6, 8, 13, 14, 13, 12, 5, 5, 6, 9],
        [14, 11, 12, 14, 8, 6, 5, 5, 15, 12, 15, 14, 9, 9, 8, 6],
        [15, 12, 13, 13, 9, 5, 8, 6, 14, 11, 12, 11, 8, 6, 5, 5],
    ].map((i) => Uint8Array.from(i));
    const shiftsL160 = /* @__PURE__ */ idxL.map((idx, i) => idx.map((j) => shifts160[i][j]));
    const shiftsR160 = /* @__PURE__ */ idxR.map((idx, i) => idx.map((j) => shifts160[i][j]));
    const Kl160 = /* @__PURE__ */ Uint32Array.from([
        0x00000000, 0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xa953fd4e,
    ]);
    const Kr160 = /* @__PURE__ */ Uint32Array.from([
        0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x7a6d76e9, 0x00000000,
    ]);
    // It's called f() in spec.
    function ripemd_f(group, x, y, z) {
        if (group === 0)
            return x ^ y ^ z;
        if (group === 1)
            return (x & y) | (~x & z);
        if (group === 2)
            return (x | ~y) ^ z;
        if (group === 3)
            return (x & z) | (y & ~z);
        return x ^ (y | ~z);
    }
    // Reusable temporary buffer
    const BUF_160 = /* @__PURE__ */ new Uint32Array(16);
    class RIPEMD160 extends HashMD {
        constructor() {
            super(64, 20, 8, true);
            this.h0 = 0x67452301 | 0;
            this.h1 = 0xefcdab89 | 0;
            this.h2 = 0x98badcfe | 0;
            this.h3 = 0x10325476 | 0;
            this.h4 = 0xc3d2e1f0 | 0;
        }
        get() {
            const { h0, h1, h2, h3, h4 } = this;
            return [h0, h1, h2, h3, h4];
        }
        set(h0, h1, h2, h3, h4) {
            this.h0 = h0 | 0;
            this.h1 = h1 | 0;
            this.h2 = h2 | 0;
            this.h3 = h3 | 0;
            this.h4 = h4 | 0;
        }
        process(view, offset) {
            for (let i = 0; i < 16; i++, offset += 4)
                BUF_160[i] = view.getUint32(offset, true);
            // prettier-ignore
            let al = this.h0 | 0, ar = al, bl = this.h1 | 0, br = bl, cl = this.h2 | 0, cr = cl, dl = this.h3 | 0, dr = dl, el = this.h4 | 0, er = el;
            // Instead of iterating 0 to 80, we split it into 5 groups
            // And use the groups in constants, functions, etc. Much simpler
            for (let group = 0; group < 5; group++) {
                const rGroup = 4 - group;
                const hbl = Kl160[group], hbr = Kr160[group]; // prettier-ignore
                const rl = idxL[group], rr = idxR[group]; // prettier-ignore
                const sl = shiftsL160[group], sr = shiftsR160[group]; // prettier-ignore
                for (let i = 0; i < 16; i++) {
                    const tl = (rotl(al + ripemd_f(group, bl, cl, dl) + BUF_160[rl[i]] + hbl, sl[i]) + el) | 0;
                    al = el, el = dl, dl = rotl(cl, 10) | 0, cl = bl, bl = tl; // prettier-ignore
                }
                // 2 loops are 10% faster
                for (let i = 0; i < 16; i++) {
                    const tr = (rotl(ar + ripemd_f(rGroup, br, cr, dr) + BUF_160[rr[i]] + hbr, sr[i]) + er) | 0;
                    ar = er, er = dr, dr = rotl(cr, 10) | 0, cr = br, br = tr; // prettier-ignore
                }
            }
            // Add the compressed chunk to the current hash value
            this.set((this.h1 + cl + dr) | 0, (this.h2 + dl + er) | 0, (this.h3 + el + ar) | 0, (this.h4 + al + br) | 0, (this.h0 + bl + cr) | 0);
        }
        roundClean() {
            clean$1(BUF_160);
        }
        destroy() {
            this.destroyed = true;
            clean$1(this.buffer);
            this.set(0, 0, 0, 0, 0);
        }
    }
    /**
     * RIPEMD-160 - a legacy hash function from 1990s.
     * * https://homes.esat.kuleuven.be/~bosselae/ripemd160.html
     * * https://homes.esat.kuleuven.be/~bosselae/ripemd160/pdf/AB-9601/AB-9601.pdf
     */
    const ripemd160$1 = /* @__PURE__ */ createHasher(() => new RIPEMD160());

    /**
     * HMAC: RFC2104 message authentication code.
     * @module
     */
    class HMAC extends Hash {
        constructor(hash, _key) {
            super();
            this.finished = false;
            this.destroyed = false;
            ahash(hash);
            const key = toBytes(_key);
            this.iHash = hash.create();
            if (typeof this.iHash.update !== 'function')
                throw new Error('Expected instance of class which extends utils.Hash');
            this.blockLen = this.iHash.blockLen;
            this.outputLen = this.iHash.outputLen;
            const blockLen = this.blockLen;
            const pad = new Uint8Array(blockLen);
            // blockLen can be bigger than outputLen
            pad.set(key.length > blockLen ? hash.create().update(key).digest() : key);
            for (let i = 0; i < pad.length; i++)
                pad[i] ^= 0x36;
            this.iHash.update(pad);
            // By doing update (processing of first block) of outer hash here we can re-use it between multiple calls via clone
            this.oHash = hash.create();
            // Undo internal XOR && apply outer XOR
            for (let i = 0; i < pad.length; i++)
                pad[i] ^= 0x36 ^ 0x5c;
            this.oHash.update(pad);
            clean$1(pad);
        }
        update(buf) {
            aexists(this);
            this.iHash.update(buf);
            return this;
        }
        digestInto(out) {
            aexists(this);
            abytes$1(out, this.outputLen);
            this.finished = true;
            this.iHash.digestInto(out);
            this.oHash.update(out);
            this.oHash.digestInto(out);
            this.destroy();
        }
        digest() {
            const out = new Uint8Array(this.oHash.outputLen);
            this.digestInto(out);
            return out;
        }
        _cloneInto(to) {
            // Create new instance without calling constructor since key already in state and we don't know it.
            to || (to = Object.create(Object.getPrototypeOf(this), {}));
            const { oHash, iHash, finished, destroyed, blockLen, outputLen } = this;
            to = to;
            to.finished = finished;
            to.destroyed = destroyed;
            to.blockLen = blockLen;
            to.outputLen = outputLen;
            to.oHash = oHash._cloneInto(to.oHash);
            to.iHash = iHash._cloneInto(to.iHash);
            return to;
        }
        clone() {
            return this._cloneInto();
        }
        destroy() {
            this.destroyed = true;
            this.oHash.destroy();
            this.iHash.destroy();
        }
    }
    /**
     * HMAC: RFC2104 message authentication code.
     * @param hash - function that would be used e.g. sha256
     * @param key - message key
     * @param message - message data
     * @example
     * import { hmac } from '@noble/hashes/hmac';
     * import { sha256 } from '@noble/hashes/sha2';
     * const mac1 = hmac(sha256, 'key', 'message');
     */
    const hmac = (hash, key, message) => new HMAC(hash, key).update(message).digest();
    hmac.create = (hash, key) => new HMAC(hash, key);

    /**
     * PBKDF (RFC 2898). Can be used to create a key from password and salt.
     * @module
     */
    // Common prologue and epilogue for sync/async functions
    function pbkdf2Init(hash, _password, _salt, _opts) {
        ahash(hash);
        const opts = checkOpts({ dkLen: 32, asyncTick: 10 }, _opts);
        const { c, dkLen, asyncTick } = opts;
        anumber(c);
        anumber(dkLen);
        anumber(asyncTick);
        if (c < 1)
            throw new Error('iterations (c) should be >= 1');
        const password = kdfInputToBytes(_password);
        const salt = kdfInputToBytes(_salt);
        // DK = PBKDF2(PRF, Password, Salt, c, dkLen);
        const DK = new Uint8Array(dkLen);
        // U1 = PRF(Password, Salt + INT_32_BE(i))
        const PRF = hmac.create(hash, password);
        const PRFSalt = PRF._cloneInto().update(salt);
        return { c, dkLen, asyncTick, DK, PRF, PRFSalt };
    }
    function pbkdf2Output(PRF, PRFSalt, DK, prfW, u) {
        PRF.destroy();
        PRFSalt.destroy();
        if (prfW)
            prfW.destroy();
        clean$1(u);
        return DK;
    }
    /**
     * PBKDF2-HMAC: RFC 2898 key derivation function
     * @param hash - hash function that would be used e.g. sha256
     * @param password - password from which a derived key is generated
     * @param salt - cryptographic salt
     * @param opts - {c, dkLen} where c is work factor and dkLen is output message size
     * @example
     * const key = pbkdf2(sha256, 'password', 'salt', { dkLen: 32, c: Math.pow(2, 18) });
     */
    function pbkdf2(hash, password, salt, opts) {
        const { c, dkLen, DK, PRF, PRFSalt } = pbkdf2Init(hash, password, salt, opts);
        let prfW; // Working copy
        const arr = new Uint8Array(4);
        const view = createView(arr);
        const u = new Uint8Array(PRF.outputLen);
        // DK = T1 + T2 + ⋯ + Tdklen/hlen
        for (let ti = 1, pos = 0; pos < dkLen; ti++, pos += PRF.outputLen) {
            // Ti = F(Password, Salt, c, i)
            const Ti = DK.subarray(pos, pos + PRF.outputLen);
            view.setInt32(0, ti, false);
            // F(Password, Salt, c, i) = U1 ^ U2 ^ ⋯ ^ Uc
            // U1 = PRF(Password, Salt + INT_32_BE(i))
            (prfW = PRFSalt._cloneInto(prfW)).update(arr).digestInto(u);
            Ti.set(u.subarray(0, Ti.length));
            for (let ui = 1; ui < c; ui++) {
                // Uc = PRF(Password, Uc−1)
                PRF._cloneInto(prfW).update(u).digestInto(u);
                for (let i = 0; i < Ti.length; i++)
                    Ti[i] ^= u[i];
            }
        }
        return pbkdf2Output(PRF, PRFSalt, DK, prfW, u);
    }

    /**
     * Internal helpers for u64. BigUint64Array is too slow as per 2025, so we implement it using Uint32Array.
     * @todo re-check https://issues.chromium.org/issues/42212588
     * @module
     */
    const U32_MASK64 = /* @__PURE__ */ BigInt(2 ** 32 - 1);
    const _32n = /* @__PURE__ */ BigInt(32);
    function fromBig(n, le = false) {
        if (le)
            return { h: Number(n & U32_MASK64), l: Number((n >> _32n) & U32_MASK64) };
        return { h: Number((n >> _32n) & U32_MASK64) | 0, l: Number(n & U32_MASK64) | 0 };
    }
    function split(lst, le = false) {
        const len = lst.length;
        let Ah = new Uint32Array(len);
        let Al = new Uint32Array(len);
        for (let i = 0; i < len; i++) {
            const { h, l } = fromBig(lst[i], le);
            [Ah[i], Al[i]] = [h, l];
        }
        return [Ah, Al];
    }
    // for Shift in [0, 32)
    const shrSH = (h, _l, s) => h >>> s;
    const shrSL = (h, l, s) => (h << (32 - s)) | (l >>> s);
    // Right rotate for Shift in [1, 32)
    const rotrSH = (h, l, s) => (h >>> s) | (l << (32 - s));
    const rotrSL = (h, l, s) => (h << (32 - s)) | (l >>> s);
    // Right rotate for Shift in (32, 64), NOTE: 32 is special case.
    const rotrBH = (h, l, s) => (h << (64 - s)) | (l >>> (s - 32));
    const rotrBL = (h, l, s) => (h >>> (s - 32)) | (l << (64 - s));
    // JS uses 32-bit signed integers for bitwise operations which means we cannot
    // simple take carry out of low bit sum by shift, we need to use division.
    function add(Ah, Al, Bh, Bl) {
        const l = (Al >>> 0) + (Bl >>> 0);
        return { h: (Ah + Bh + ((l / 2 ** 32) | 0)) | 0, l: l | 0 };
    }
    // Addition with more than 2 elements
    const add3L = (Al, Bl, Cl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0);
    const add3H = (low, Ah, Bh, Ch) => (Ah + Bh + Ch + ((low / 2 ** 32) | 0)) | 0;
    const add4L = (Al, Bl, Cl, Dl) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0);
    const add4H = (low, Ah, Bh, Ch, Dh) => (Ah + Bh + Ch + Dh + ((low / 2 ** 32) | 0)) | 0;
    const add5L = (Al, Bl, Cl, Dl, El) => (Al >>> 0) + (Bl >>> 0) + (Cl >>> 0) + (Dl >>> 0) + (El >>> 0);
    const add5H = (low, Ah, Bh, Ch, Dh, Eh) => (Ah + Bh + Ch + Dh + Eh + ((low / 2 ** 32) | 0)) | 0;

    /**
     * SHA2 hash function. A.k.a. sha256, sha384, sha512, sha512_224, sha512_256.
     * SHA256 is the fastest hash implementable in JS, even faster than Blake3.
     * Check out [RFC 4634](https://datatracker.ietf.org/doc/html/rfc4634) and
     * [FIPS 180-4](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf).
     * @module
     */
    /**
     * Round constants:
     * First 32 bits of fractional parts of the cube roots of the first 64 primes 2..311)
     */
    // prettier-ignore
    const SHA256_K = /* @__PURE__ */ Uint32Array.from([
        0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
        0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
        0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
        0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
        0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
        0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
        0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
        0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ]);
    /** Reusable temporary buffer. "W" comes straight from spec. */
    const SHA256_W = /* @__PURE__ */ new Uint32Array(64);
    class SHA256 extends HashMD {
        constructor(outputLen = 32) {
            super(64, outputLen, 8, false);
            // We cannot use array here since array allows indexing by variable
            // which means optimizer/compiler cannot use registers.
            this.A = SHA256_IV[0] | 0;
            this.B = SHA256_IV[1] | 0;
            this.C = SHA256_IV[2] | 0;
            this.D = SHA256_IV[3] | 0;
            this.E = SHA256_IV[4] | 0;
            this.F = SHA256_IV[5] | 0;
            this.G = SHA256_IV[6] | 0;
            this.H = SHA256_IV[7] | 0;
        }
        get() {
            const { A, B, C, D, E, F, G, H } = this;
            return [A, B, C, D, E, F, G, H];
        }
        // prettier-ignore
        set(A, B, C, D, E, F, G, H) {
            this.A = A | 0;
            this.B = B | 0;
            this.C = C | 0;
            this.D = D | 0;
            this.E = E | 0;
            this.F = F | 0;
            this.G = G | 0;
            this.H = H | 0;
        }
        process(view, offset) {
            // Extend the first 16 words into the remaining 48 words w[16..63] of the message schedule array
            for (let i = 0; i < 16; i++, offset += 4)
                SHA256_W[i] = view.getUint32(offset, false);
            for (let i = 16; i < 64; i++) {
                const W15 = SHA256_W[i - 15];
                const W2 = SHA256_W[i - 2];
                const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ (W15 >>> 3);
                const s1 = rotr(W2, 17) ^ rotr(W2, 19) ^ (W2 >>> 10);
                SHA256_W[i] = (s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16]) | 0;
            }
            // Compression function main loop, 64 rounds
            let { A, B, C, D, E, F, G, H } = this;
            for (let i = 0; i < 64; i++) {
                const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
                const T1 = (H + sigma1 + Chi(E, F, G) + SHA256_K[i] + SHA256_W[i]) | 0;
                const sigma0 = rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22);
                const T2 = (sigma0 + Maj(A, B, C)) | 0;
                H = G;
                G = F;
                F = E;
                E = (D + T1) | 0;
                D = C;
                C = B;
                B = A;
                A = (T1 + T2) | 0;
            }
            // Add the compressed chunk to the current hash value
            A = (A + this.A) | 0;
            B = (B + this.B) | 0;
            C = (C + this.C) | 0;
            D = (D + this.D) | 0;
            E = (E + this.E) | 0;
            F = (F + this.F) | 0;
            G = (G + this.G) | 0;
            H = (H + this.H) | 0;
            this.set(A, B, C, D, E, F, G, H);
        }
        roundClean() {
            clean$1(SHA256_W);
        }
        destroy() {
            this.set(0, 0, 0, 0, 0, 0, 0, 0);
            clean$1(this.buffer);
        }
    }
    // SHA2-512 is slower than sha256 in js because u64 operations are slow.
    // Round contants
    // First 32 bits of the fractional parts of the cube roots of the first 80 primes 2..409
    // prettier-ignore
    const K512 = /* @__PURE__ */ (() => split([
        '0x428a2f98d728ae22', '0x7137449123ef65cd', '0xb5c0fbcfec4d3b2f', '0xe9b5dba58189dbbc',
        '0x3956c25bf348b538', '0x59f111f1b605d019', '0x923f82a4af194f9b', '0xab1c5ed5da6d8118',
        '0xd807aa98a3030242', '0x12835b0145706fbe', '0x243185be4ee4b28c', '0x550c7dc3d5ffb4e2',
        '0x72be5d74f27b896f', '0x80deb1fe3b1696b1', '0x9bdc06a725c71235', '0xc19bf174cf692694',
        '0xe49b69c19ef14ad2', '0xefbe4786384f25e3', '0x0fc19dc68b8cd5b5', '0x240ca1cc77ac9c65',
        '0x2de92c6f592b0275', '0x4a7484aa6ea6e483', '0x5cb0a9dcbd41fbd4', '0x76f988da831153b5',
        '0x983e5152ee66dfab', '0xa831c66d2db43210', '0xb00327c898fb213f', '0xbf597fc7beef0ee4',
        '0xc6e00bf33da88fc2', '0xd5a79147930aa725', '0x06ca6351e003826f', '0x142929670a0e6e70',
        '0x27b70a8546d22ffc', '0x2e1b21385c26c926', '0x4d2c6dfc5ac42aed', '0x53380d139d95b3df',
        '0x650a73548baf63de', '0x766a0abb3c77b2a8', '0x81c2c92e47edaee6', '0x92722c851482353b',
        '0xa2bfe8a14cf10364', '0xa81a664bbc423001', '0xc24b8b70d0f89791', '0xc76c51a30654be30',
        '0xd192e819d6ef5218', '0xd69906245565a910', '0xf40e35855771202a', '0x106aa07032bbd1b8',
        '0x19a4c116b8d2d0c8', '0x1e376c085141ab53', '0x2748774cdf8eeb99', '0x34b0bcb5e19b48a8',
        '0x391c0cb3c5c95a63', '0x4ed8aa4ae3418acb', '0x5b9cca4f7763e373', '0x682e6ff3d6b2b8a3',
        '0x748f82ee5defb2fc', '0x78a5636f43172f60', '0x84c87814a1f0ab72', '0x8cc702081a6439ec',
        '0x90befffa23631e28', '0xa4506cebde82bde9', '0xbef9a3f7b2c67915', '0xc67178f2e372532b',
        '0xca273eceea26619c', '0xd186b8c721c0c207', '0xeada7dd6cde0eb1e', '0xf57d4f7fee6ed178',
        '0x06f067aa72176fba', '0x0a637dc5a2c898a6', '0x113f9804bef90dae', '0x1b710b35131c471b',
        '0x28db77f523047d84', '0x32caab7b40c72493', '0x3c9ebe0a15c9bebc', '0x431d67c49c100d4c',
        '0x4cc5d4becb3e42b6', '0x597f299cfc657e2a', '0x5fcb6fab3ad6faec', '0x6c44198c4a475817'
    ].map(n => BigInt(n))))();
    const SHA512_Kh = /* @__PURE__ */ (() => K512[0])();
    const SHA512_Kl = /* @__PURE__ */ (() => K512[1])();
    // Reusable temporary buffers
    const SHA512_W_H = /* @__PURE__ */ new Uint32Array(80);
    const SHA512_W_L = /* @__PURE__ */ new Uint32Array(80);
    class SHA512 extends HashMD {
        constructor(outputLen = 64) {
            super(128, outputLen, 16, false);
            // We cannot use array here since array allows indexing by variable
            // which means optimizer/compiler cannot use registers.
            // h -- high 32 bits, l -- low 32 bits
            this.Ah = SHA512_IV[0] | 0;
            this.Al = SHA512_IV[1] | 0;
            this.Bh = SHA512_IV[2] | 0;
            this.Bl = SHA512_IV[3] | 0;
            this.Ch = SHA512_IV[4] | 0;
            this.Cl = SHA512_IV[5] | 0;
            this.Dh = SHA512_IV[6] | 0;
            this.Dl = SHA512_IV[7] | 0;
            this.Eh = SHA512_IV[8] | 0;
            this.El = SHA512_IV[9] | 0;
            this.Fh = SHA512_IV[10] | 0;
            this.Fl = SHA512_IV[11] | 0;
            this.Gh = SHA512_IV[12] | 0;
            this.Gl = SHA512_IV[13] | 0;
            this.Hh = SHA512_IV[14] | 0;
            this.Hl = SHA512_IV[15] | 0;
        }
        // prettier-ignore
        get() {
            const { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
            return [Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl];
        }
        // prettier-ignore
        set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl) {
            this.Ah = Ah | 0;
            this.Al = Al | 0;
            this.Bh = Bh | 0;
            this.Bl = Bl | 0;
            this.Ch = Ch | 0;
            this.Cl = Cl | 0;
            this.Dh = Dh | 0;
            this.Dl = Dl | 0;
            this.Eh = Eh | 0;
            this.El = El | 0;
            this.Fh = Fh | 0;
            this.Fl = Fl | 0;
            this.Gh = Gh | 0;
            this.Gl = Gl | 0;
            this.Hh = Hh | 0;
            this.Hl = Hl | 0;
        }
        process(view, offset) {
            // Extend the first 16 words into the remaining 64 words w[16..79] of the message schedule array
            for (let i = 0; i < 16; i++, offset += 4) {
                SHA512_W_H[i] = view.getUint32(offset);
                SHA512_W_L[i] = view.getUint32((offset += 4));
            }
            for (let i = 16; i < 80; i++) {
                // s0 := (w[i-15] rightrotate 1) xor (w[i-15] rightrotate 8) xor (w[i-15] rightshift 7)
                const W15h = SHA512_W_H[i - 15] | 0;
                const W15l = SHA512_W_L[i - 15] | 0;
                const s0h = rotrSH(W15h, W15l, 1) ^ rotrSH(W15h, W15l, 8) ^ shrSH(W15h, W15l, 7);
                const s0l = rotrSL(W15h, W15l, 1) ^ rotrSL(W15h, W15l, 8) ^ shrSL(W15h, W15l, 7);
                // s1 := (w[i-2] rightrotate 19) xor (w[i-2] rightrotate 61) xor (w[i-2] rightshift 6)
                const W2h = SHA512_W_H[i - 2] | 0;
                const W2l = SHA512_W_L[i - 2] | 0;
                const s1h = rotrSH(W2h, W2l, 19) ^ rotrBH(W2h, W2l, 61) ^ shrSH(W2h, W2l, 6);
                const s1l = rotrSL(W2h, W2l, 19) ^ rotrBL(W2h, W2l, 61) ^ shrSL(W2h, W2l, 6);
                // SHA256_W[i] = s0 + s1 + SHA256_W[i - 7] + SHA256_W[i - 16];
                const SUMl = add4L(s0l, s1l, SHA512_W_L[i - 7], SHA512_W_L[i - 16]);
                const SUMh = add4H(SUMl, s0h, s1h, SHA512_W_H[i - 7], SHA512_W_H[i - 16]);
                SHA512_W_H[i] = SUMh | 0;
                SHA512_W_L[i] = SUMl | 0;
            }
            let { Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl } = this;
            // Compression function main loop, 80 rounds
            for (let i = 0; i < 80; i++) {
                // S1 := (e rightrotate 14) xor (e rightrotate 18) xor (e rightrotate 41)
                const sigma1h = rotrSH(Eh, El, 14) ^ rotrSH(Eh, El, 18) ^ rotrBH(Eh, El, 41);
                const sigma1l = rotrSL(Eh, El, 14) ^ rotrSL(Eh, El, 18) ^ rotrBL(Eh, El, 41);
                //const T1 = (H + sigma1 + Chi(E, F, G) + SHA256_K[i] + SHA256_W[i]) | 0;
                const CHIh = (Eh & Fh) ^ (~Eh & Gh);
                const CHIl = (El & Fl) ^ (~El & Gl);
                // T1 = H + sigma1 + Chi(E, F, G) + SHA512_K[i] + SHA512_W[i]
                // prettier-ignore
                const T1ll = add5L(Hl, sigma1l, CHIl, SHA512_Kl[i], SHA512_W_L[i]);
                const T1h = add5H(T1ll, Hh, sigma1h, CHIh, SHA512_Kh[i], SHA512_W_H[i]);
                const T1l = T1ll | 0;
                // S0 := (a rightrotate 28) xor (a rightrotate 34) xor (a rightrotate 39)
                const sigma0h = rotrSH(Ah, Al, 28) ^ rotrBH(Ah, Al, 34) ^ rotrBH(Ah, Al, 39);
                const sigma0l = rotrSL(Ah, Al, 28) ^ rotrBL(Ah, Al, 34) ^ rotrBL(Ah, Al, 39);
                const MAJh = (Ah & Bh) ^ (Ah & Ch) ^ (Bh & Ch);
                const MAJl = (Al & Bl) ^ (Al & Cl) ^ (Bl & Cl);
                Hh = Gh | 0;
                Hl = Gl | 0;
                Gh = Fh | 0;
                Gl = Fl | 0;
                Fh = Eh | 0;
                Fl = El | 0;
                ({ h: Eh, l: El } = add(Dh | 0, Dl | 0, T1h | 0, T1l | 0));
                Dh = Ch | 0;
                Dl = Cl | 0;
                Ch = Bh | 0;
                Cl = Bl | 0;
                Bh = Ah | 0;
                Bl = Al | 0;
                const All = add3L(T1l, sigma0l, MAJl);
                Ah = add3H(All, T1h, sigma0h, MAJh);
                Al = All | 0;
            }
            // Add the compressed chunk to the current hash value
            ({ h: Ah, l: Al } = add(this.Ah | 0, this.Al | 0, Ah | 0, Al | 0));
            ({ h: Bh, l: Bl } = add(this.Bh | 0, this.Bl | 0, Bh | 0, Bl | 0));
            ({ h: Ch, l: Cl } = add(this.Ch | 0, this.Cl | 0, Ch | 0, Cl | 0));
            ({ h: Dh, l: Dl } = add(this.Dh | 0, this.Dl | 0, Dh | 0, Dl | 0));
            ({ h: Eh, l: El } = add(this.Eh | 0, this.El | 0, Eh | 0, El | 0));
            ({ h: Fh, l: Fl } = add(this.Fh | 0, this.Fl | 0, Fh | 0, Fl | 0));
            ({ h: Gh, l: Gl } = add(this.Gh | 0, this.Gl | 0, Gh | 0, Gl | 0));
            ({ h: Hh, l: Hl } = add(this.Hh | 0, this.Hl | 0, Hh | 0, Hl | 0));
            this.set(Ah, Al, Bh, Bl, Ch, Cl, Dh, Dl, Eh, El, Fh, Fl, Gh, Gl, Hh, Hl);
        }
        roundClean() {
            clean$1(SHA512_W_H, SHA512_W_L);
        }
        destroy() {
            clean$1(this.buffer);
            this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        }
    }
    /**
     * SHA2-256 hash function from RFC 4634.
     *
     * It is the fastest JS hash, even faster than Blake3.
     * To break sha256 using birthday attack, attackers need to try 2^128 hashes.
     * BTC network is doing 2^70 hashes/sec (2^95 hashes/year) as per 2025.
     */
    const sha256$1 = /* @__PURE__ */ createHasher(() => new SHA256());

    /**
     * RFC 7914 Scrypt KDF. Can be used to create a key from password and salt.
     * @module
     */
    // The main Scrypt loop: uses Salsa extensively.
    // Six versions of the function were tried, this is the fastest one.
    // prettier-ignore
    function XorAndSalsa(prev, pi, input, ii, out, oi) {
        // Based on https://cr.yp.to/salsa20.html
        // Xor blocks
        let y00 = prev[pi++] ^ input[ii++], y01 = prev[pi++] ^ input[ii++];
        let y02 = prev[pi++] ^ input[ii++], y03 = prev[pi++] ^ input[ii++];
        let y04 = prev[pi++] ^ input[ii++], y05 = prev[pi++] ^ input[ii++];
        let y06 = prev[pi++] ^ input[ii++], y07 = prev[pi++] ^ input[ii++];
        let y08 = prev[pi++] ^ input[ii++], y09 = prev[pi++] ^ input[ii++];
        let y10 = prev[pi++] ^ input[ii++], y11 = prev[pi++] ^ input[ii++];
        let y12 = prev[pi++] ^ input[ii++], y13 = prev[pi++] ^ input[ii++];
        let y14 = prev[pi++] ^ input[ii++], y15 = prev[pi++] ^ input[ii++];
        // Save state to temporary variables (salsa)
        let x00 = y00, x01 = y01, x02 = y02, x03 = y03, x04 = y04, x05 = y05, x06 = y06, x07 = y07, x08 = y08, x09 = y09, x10 = y10, x11 = y11, x12 = y12, x13 = y13, x14 = y14, x15 = y15;
        // Main loop (salsa)
        for (let i = 0; i < 8; i += 2) {
            x04 ^= rotl(x00 + x12 | 0, 7);
            x08 ^= rotl(x04 + x00 | 0, 9);
            x12 ^= rotl(x08 + x04 | 0, 13);
            x00 ^= rotl(x12 + x08 | 0, 18);
            x09 ^= rotl(x05 + x01 | 0, 7);
            x13 ^= rotl(x09 + x05 | 0, 9);
            x01 ^= rotl(x13 + x09 | 0, 13);
            x05 ^= rotl(x01 + x13 | 0, 18);
            x14 ^= rotl(x10 + x06 | 0, 7);
            x02 ^= rotl(x14 + x10 | 0, 9);
            x06 ^= rotl(x02 + x14 | 0, 13);
            x10 ^= rotl(x06 + x02 | 0, 18);
            x03 ^= rotl(x15 + x11 | 0, 7);
            x07 ^= rotl(x03 + x15 | 0, 9);
            x11 ^= rotl(x07 + x03 | 0, 13);
            x15 ^= rotl(x11 + x07 | 0, 18);
            x01 ^= rotl(x00 + x03 | 0, 7);
            x02 ^= rotl(x01 + x00 | 0, 9);
            x03 ^= rotl(x02 + x01 | 0, 13);
            x00 ^= rotl(x03 + x02 | 0, 18);
            x06 ^= rotl(x05 + x04 | 0, 7);
            x07 ^= rotl(x06 + x05 | 0, 9);
            x04 ^= rotl(x07 + x06 | 0, 13);
            x05 ^= rotl(x04 + x07 | 0, 18);
            x11 ^= rotl(x10 + x09 | 0, 7);
            x08 ^= rotl(x11 + x10 | 0, 9);
            x09 ^= rotl(x08 + x11 | 0, 13);
            x10 ^= rotl(x09 + x08 | 0, 18);
            x12 ^= rotl(x15 + x14 | 0, 7);
            x13 ^= rotl(x12 + x15 | 0, 9);
            x14 ^= rotl(x13 + x12 | 0, 13);
            x15 ^= rotl(x14 + x13 | 0, 18);
        }
        // Write output (salsa)
        out[oi++] = (y00 + x00) | 0;
        out[oi++] = (y01 + x01) | 0;
        out[oi++] = (y02 + x02) | 0;
        out[oi++] = (y03 + x03) | 0;
        out[oi++] = (y04 + x04) | 0;
        out[oi++] = (y05 + x05) | 0;
        out[oi++] = (y06 + x06) | 0;
        out[oi++] = (y07 + x07) | 0;
        out[oi++] = (y08 + x08) | 0;
        out[oi++] = (y09 + x09) | 0;
        out[oi++] = (y10 + x10) | 0;
        out[oi++] = (y11 + x11) | 0;
        out[oi++] = (y12 + x12) | 0;
        out[oi++] = (y13 + x13) | 0;
        out[oi++] = (y14 + x14) | 0;
        out[oi++] = (y15 + x15) | 0;
    }
    function BlockMix(input, ii, out, oi, r) {
        // The block B is r 128-byte chunks (which is equivalent of 2r 64-byte chunks)
        let head = oi + 0;
        let tail = oi + 16 * r;
        for (let i = 0; i < 16; i++)
            out[tail + i] = input[ii + (2 * r - 1) * 16 + i]; // X ← B[2r−1]
        for (let i = 0; i < r; i++, head += 16, ii += 16) {
            // We write odd & even Yi at same time. Even: 0bXXXXX0 Odd:  0bXXXXX1
            XorAndSalsa(out, tail, input, ii, out, head); // head[i] = Salsa(blockIn[2*i] ^ tail[i-1])
            if (i > 0)
                tail += 16; // First iteration overwrites tmp value in tail
            XorAndSalsa(out, head, input, (ii += 16), out, tail); // tail[i] = Salsa(blockIn[2*i+1] ^ head[i])
        }
    }
    // Common prologue and epilogue for sync/async functions
    function scryptInit(password, salt, _opts) {
        // Maxmem - 1GB+1KB by default
        const opts = checkOpts({
            dkLen: 32,
            asyncTick: 10,
            maxmem: 1024 ** 3 + 1024,
        }, _opts);
        const { N, r, p, dkLen, asyncTick, maxmem, onProgress } = opts;
        anumber(N);
        anumber(r);
        anumber(p);
        anumber(dkLen);
        anumber(asyncTick);
        anumber(maxmem);
        if (onProgress !== undefined && typeof onProgress !== 'function')
            throw new Error('progressCb should be function');
        const blockSize = 128 * r;
        const blockSize32 = blockSize / 4;
        // Max N is 2^32 (Integrify is 32-bit). Real limit is 2^22: JS engines Uint8Array limit is 4GB in 2024.
        // Spec check `N >= 2^(blockSize / 8)` is not done for compat with popular libs,
        // which used incorrect r: 1, p: 8. Also, the check seems to be a spec error:
        // https://www.rfc-editor.org/errata_search.php?rfc=7914
        const pow32 = Math.pow(2, 32);
        if (N <= 1 || (N & (N - 1)) !== 0 || N > pow32) {
            throw new Error('Scrypt: N must be larger than 1, a power of 2, and less than 2^32');
        }
        if (p < 0 || p > ((pow32 - 1) * 32) / blockSize) {
            throw new Error('Scrypt: p must be a positive integer less than or equal to ((2^32 - 1) * 32) / (128 * r)');
        }
        if (dkLen < 0 || dkLen > (pow32 - 1) * 32) {
            throw new Error('Scrypt: dkLen should be positive integer less than or equal to (2^32 - 1) * 32');
        }
        const memUsed = blockSize * (N + p);
        if (memUsed > maxmem) {
            throw new Error('Scrypt: memused is bigger than maxMem. Expected 128 * r * (N + p) > maxmem of ' + maxmem);
        }
        // [B0...Bp−1] ← PBKDF2HMAC-SHA256(Passphrase, Salt, 1, blockSize*ParallelizationFactor)
        // Since it has only one iteration there is no reason to use async variant
        const B = pbkdf2(sha256$1, password, salt, { c: 1, dkLen: blockSize * p });
        const B32 = u32$1(B);
        // Re-used between parallel iterations. Array(iterations) of B
        const V = u32$1(new Uint8Array(blockSize * N));
        const tmp = u32$1(new Uint8Array(blockSize));
        let blockMixCb = () => { };
        if (onProgress) {
            const totalBlockMix = 2 * N * p;
            // Invoke callback if progress changes from 10.01 to 10.02
            // Allows to draw smooth progress bar on up to 8K screen
            const callbackPer = Math.max(Math.floor(totalBlockMix / 10000), 1);
            let blockMixCnt = 0;
            blockMixCb = () => {
                blockMixCnt++;
                if (onProgress && (!(blockMixCnt % callbackPer) || blockMixCnt === totalBlockMix))
                    onProgress(blockMixCnt / totalBlockMix);
            };
        }
        return { N, r, p, dkLen, blockSize32, V, B32, B, tmp, blockMixCb, asyncTick };
    }
    function scryptOutput(password, dkLen, B, V, tmp) {
        const res = pbkdf2(sha256$1, password, B, { c: 1, dkLen });
        clean$1(B, V, tmp);
        return res;
    }
    /**
     * Scrypt KDF from RFC 7914.
     * @param password - pass
     * @param salt - salt
     * @param opts - parameters
     * - `N` is cpu/mem work factor (power of 2 e.g. 2**18)
     * - `r` is block size (8 is common), fine-tunes sequential memory read size and performance
     * - `p` is parallelization factor (1 is common)
     * - `dkLen` is output key length in bytes e.g. 32.
     * - `asyncTick` - (default: 10) max time in ms for which async function can block execution
     * - `maxmem` - (default: `1024 ** 3 + 1024` aka 1GB+1KB). A limit that the app could use for scrypt
     * - `onProgress` - callback function that would be executed for progress report
     * @returns Derived key
     * @example
     * scrypt('password', 'salt', { N: 2**18, r: 8, p: 1, dkLen: 32 });
     */
    function scrypt$1(password, salt, opts) {
        const { N, r, p, dkLen, blockSize32, V, B32, B, tmp, blockMixCb } = scryptInit(password, salt, opts);
        swap32IfBE(B32);
        for (let pi = 0; pi < p; pi++) {
            const Pi = blockSize32 * pi;
            for (let i = 0; i < blockSize32; i++)
                V[i] = B32[Pi + i]; // V[0] = B[i]
            for (let i = 0, pos = 0; i < N - 1; i++) {
                BlockMix(V, pos, V, (pos += blockSize32), r); // V[i] = BlockMix(V[i-1]);
                blockMixCb();
            }
            BlockMix(V, (N - 1) * blockSize32, B32, Pi, r); // Process last element
            blockMixCb();
            for (let i = 0; i < N; i++) {
                // First u32 of the last 64-byte block (u32 is LE)
                const j = B32[Pi + blockSize32 - 16] % N; // j = Integrify(X) % iterations
                for (let k = 0; k < blockSize32; k++)
                    tmp[k] = B32[Pi + k] ^ V[j * blockSize32 + k]; // tmp = B ^ V[j]
                BlockMix(tmp, 0, B32, Pi, r); // B = BlockMix(B ^ V[j])
                blockMixCb();
            }
        }
        swap32IfBE(B32);
        return scryptOutput(password, dkLen, B, V, tmp);
    }
    /**
     * Scrypt KDF from RFC 7914. Async version.
     * @example
     * await scryptAsync('password', 'salt', { N: 2**18, r: 8, p: 1, dkLen: 32 });
     */
    async function scryptAsync$1(password, salt, opts) {
        const { N, r, p, dkLen, blockSize32, V, B32, B, tmp, blockMixCb, asyncTick } = scryptInit(password, salt, opts);
        swap32IfBE(B32);
        for (let pi = 0; pi < p; pi++) {
            const Pi = blockSize32 * pi;
            for (let i = 0; i < blockSize32; i++)
                V[i] = B32[Pi + i]; // V[0] = B[i]
            let pos = 0;
            await asyncLoop(N - 1, asyncTick, () => {
                BlockMix(V, pos, V, (pos += blockSize32), r); // V[i] = BlockMix(V[i-1]);
                blockMixCb();
            });
            BlockMix(V, (N - 1) * blockSize32, B32, Pi, r); // Process last element
            blockMixCb();
            await asyncLoop(N, asyncTick, () => {
                // First u32 of the last 64-byte block (u32 is LE)
                const j = B32[Pi + blockSize32 - 16] % N; // j = Integrify(X) % iterations
                for (let k = 0; k < blockSize32; k++)
                    tmp[k] = B32[Pi + k] ^ V[j * blockSize32 + k]; // tmp = B ^ V[j]
                BlockMix(tmp, 0, B32, Pi, r); // B = BlockMix(B ^ V[j])
                blockMixCb();
            });
        }
        swap32IfBE(B32);
        return scryptOutput(password, dkLen, B, V, tmp);
    }

    // SPDX-License-Identifier: MIT
    /**
     * Converts a hex string (with or without `0x`) or bytes into bytes.
     *
     * @param data - A hex string, a byte array, or an array of numbers.
     * @returns The bytes.
     * @throws {TypeError} If a string is not valid hex.
     */
    function getBytes(data) {
        if (data == null)
            return new Uint8Array();
        if (data instanceof Uint8Array)
            return data;
        if (Array.isArray(data))
            return new Uint8Array(data);
        const hex = data.startsWith('0x') || data.startsWith('0X') ? data.slice(2) : data;
        if (hex.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(hex)) {
            throw new TypeError(`Invalid hex string: ${data}`);
        }
        const bytes = new Uint8Array(hex.length / 2);
        for (let index = 0; index < bytes.length; index++) {
            bytes[index] = parseInt(hex.slice(index * 2, index * 2 + 2), 16);
        }
        return bytes;
    }
    /**
     * Reverses the order of bytes.
     *
     * @param data - The bytes.
     * @returns A new, reversed byte array.
     */
    function bytesReverse(data) {
        return getBytes(data).slice().reverse();
    }
    /**
     * Converts bytes into a lowercase hex string; a hex string is returned lowercased.
     *
     * @param data - The bytes or hex string.
     * @returns The hex string.
     */
    function bytesToString(data) {
        if (data == null)
            return '';
        if (typeof data === 'string')
            return bytesToString(getBytes(data));
        return Array.from(data, (byte) => byte.toString(16).padStart(2, '0')).join('');
    }
    /**
     * Converts bytes into an unsigned integer.
     *
     * @param data - The bytes.
     * @param endianness - `'big'` or `'little'`. (default: `'big'`)
     * @returns The integer.
     */
    function bytesToInteger(data, endianness = 'big') {
        const bytes = endianness === 'little' ? bytesReverse(data) : data;
        return bytes.reduce((integer, byte) => (integer << BigInt(8)) + BigInt(byte), BigInt(0));
    }
    /**
     * Converts an unsigned integer into bytes.
     *
     * @param data - The integer.
     * @param length - The byte length; the fewest bytes that hold the integer by default.
     * @param endianness - `'big'` or `'little'`. (default: `'big'`)
     * @returns The bytes.
     * @throws {RangeError} If the integer is negative, or does not fit in `length` bytes.
     */
    function integerToBytes(data, length, endianness = 'big') {
        let value = BigInt(data);
        if (value < BigInt(0))
            throw new RangeError(`Cannot convert a negative integer: ${value}`);
        const bytes = [];
        while (value > BigInt(0)) {
            bytes.unshift(Number(value & BigInt(0xff)));
            value >>= BigInt(8);
        }
        if (bytes.length === 0)
            bytes.push(0);
        if (length !== undefined) {
            if (bytes.length > length)
                throw new RangeError(`Integer ${data} does not fit in ${length} bytes`);
            while (bytes.length < length)
                bytes.unshift(0);
        }
        const result = new Uint8Array(bytes);
        return endianness === 'little' ? bytesReverse(result) : result;
    }
    /**
     * Joins byte arrays into one.
     *
     * @param chunks - The byte arrays.
     * @returns A new byte array.
     */
    function concatBytes(...chunks) {
        const result = new Uint8Array(chunks.reduce((length, chunk) => length + chunk.length, 0));
        let offset = 0;
        for (const chunk of chunks) {
            result.set(chunk, offset);
            offset += chunk.length;
        }
        return result;
    }
    /**
     * Compares two byte arrays.
     *
     * @param a - The first byte array.
     * @param b - The second byte array.
     * @returns Whether they hold the same bytes.
     */
    function equalBytes(a, b) {
        if (a.length !== b.length)
            return false;
        return a.every((byte, index) => byte === b[index]);
    }

    // SPDX-License-Identifier: MIT
    /**
     * Hashes with RIPEMD-160.
     *
     * @param data - The bytes, or a hex string.
     * @returns The 20-byte hash.
     */
    function ripemd160(data) {
        return ripemd160$1(getBytes(data));
    }
    /**
     * Hashes with SHA-256.
     *
     * @param data - The bytes, or a hex string.
     * @returns The 32-byte hash.
     */
    function sha256(data) {
        return sha256$1(getBytes(data));
    }
    /**
     * Hashes twice with SHA-256.
     *
     * @param data - The bytes, or a hex string.
     * @returns The 32-byte hash.
     */
    function doubleSha256(data) {
        return sha256(sha256(data));
    }
    /**
     * The checksum of Base58Check: the first 4 bytes of the double SHA-256.
     *
     * @param data - The bytes, or a hex string.
     * @returns The 4-byte checksum.
     */
    function getChecksum(data) {
        return doubleSha256(data).slice(0, 4);
    }
    /**
     * Hashes with SHA-256 and then RIPEMD-160, as for a P2PKH address.
     *
     * @param data - The bytes, or a hex string.
     * @returns The 20-byte hash.
     */
    function hash160(data) {
        return ripemd160(sha256(data));
    }
    /**
     * Derives a key with scrypt.
     *
     * @param password - The password bytes.
     * @param salt - The salt bytes.
     * @param length - The key length in bytes.
     * @param options - The scrypt cost parameters.
     * @returns The derived key.
     */
    function scrypt(password, salt, length, options) {
        return scrypt$1(password, salt, { N: options.N, r: options.r, p: options.p, dkLen: length });
    }
    /**
     * Derives a key with scrypt in chunks, reporting progress. Its pauses only let other promises
     * run, not the browser draw, so a page should call it from a Web Worker to stay responsive.
     *
     * @param password - The password bytes.
     * @param salt - The salt bytes.
     * @param length - The key length in bytes.
     * @param options - The scrypt cost parameters and an optional progress callback.
     * @returns The derived key.
     */
    function scryptAsync(password, salt, length, options) {
        return scryptAsync$1(password, salt, {
            N: options.N, r: options.r, p: options.p, dkLen: length, onProgress: options.onProgress
        });
    }
    /**
     * Encrypts one or more 16-byte blocks with AES-256 in ECB mode, without padding.
     *
     * @param key - The 32-byte key.
     * @param data - The blocks to encrypt.
     * @returns The encrypted blocks.
     */
    function aesEncrypt(key, data) {
        return ecb(key, { disablePadding: true }).encrypt(data);
    }
    /**
     * Decrypts one or more 16-byte blocks with AES-256 in ECB mode, without padding.
     *
     * @param key - The 32-byte key.
     * @param data - The blocks to decrypt.
     * @returns The decrypted blocks.
     */
    function aesDecrypt(key, data) {
        return ecb(key, { disablePadding: true }).decrypt(data);
    }
    /**
     * XORs two byte arrays of the same length.
     *
     * @param a - The first byte array.
     * @param b - The second byte array.
     * @returns A new byte array.
     */
    function xorBytes(a, b) {
        const result = new Uint8Array(a.length);
        for (let index = 0; index < a.length; index++) {
            result[index] = a[index] ^ b[index];
        }
        return result;
    }

    // SPDX-License-Identifier: MIT
    /** The Base58 alphabet of Bitcoin, used unless a cryptocurrency has its own (Ripple). */
    const BITCOIN_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    /**
     * Encodes bytes in Base58; each leading zero byte becomes the alphabet's first character.
     *
     * @param data - The bytes, or a hex string.
     * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
     * @returns The Base58 string.
     */
    function encode(data, alphabet = BITCOIN_ALPHABET) {
        const bytes = getBytes(data);
        let value = bytes.reduce((integer, byte) => (integer << BigInt(8)) + BigInt(byte), BigInt(0));
        let encoded = '';
        while (value > BigInt(0)) {
            encoded = alphabet[Number(value % BigInt(58))] + encoded;
            value /= BigInt(58);
        }
        for (const byte of bytes) {
            if (byte !== 0)
                break;
            encoded = alphabet[0] + encoded;
        }
        return encoded;
    }
    /**
     * Decodes a Base58 string into bytes.
     *
     * @param data - The Base58 string.
     * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
     * @returns The bytes.
     * @throws {Error} If the string has a character outside the alphabet.
     */
    function decode(data, alphabet = BITCOIN_ALPHABET) {
        let value = BigInt(0);
        for (const character of data) {
            const digit = alphabet.indexOf(character);
            if (digit < 0)
                throw new Error(`Invalid Base58 character: ${character}`);
            value = value * BigInt(58) + BigInt(digit);
        }
        const bytes = [];
        while (value > BigInt(0)) {
            bytes.unshift(Number(value & BigInt(0xff)));
            value >>= BigInt(8);
        }
        for (const character of data) {
            if (character !== alphabet[0])
                break;
            bytes.unshift(0);
        }
        return new Uint8Array(bytes);
    }
    /**
     * Encodes bytes in Base58 with a 4-byte checksum (Base58Check).
     *
     * @param raw - The bytes, or a hex string.
     * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
     * @returns The Base58Check string.
     */
    function checkEncode(raw, alphabet = BITCOIN_ALPHABET) {
        const bytes = getBytes(raw);
        return encode(concatBytes(bytes, getChecksum(bytes)), alphabet);
    }
    /**
     * Decodes a Base58Check string, checking its 4-byte checksum.
     *
     * @param data - The Base58Check string.
     * @param alphabet - The Base58 alphabet. (default: Bitcoin's)
     * @returns The bytes, without the checksum.
     * @throws {Error} If the checksum does not match.
     */
    function checkDecode(data, alphabet = BITCOIN_ALPHABET) {
        const decoded = decode(data, alphabet);
        const raw = decoded.slice(0, -4);
        if (decoded.length < 4 || !equalBytes(getChecksum(raw), decoded.slice(-4))) {
            throw new Error('Invalid Base58 checksum');
        }
        return raw;
    }

    // SPDX-License-Identifier: MIT
    /** Base class of every error thrown by @hdwallet/bip38. */
    class BIP38Error extends Error {
        constructor(message, options) {
            const expected = Array.isArray(options?.expected)
                ? options.expected.map((item) => `'${item}'`).join(', ')
                : options?.expected;
            const facts = [];
            if (expected !== undefined)
                facts.push(`expected: ${expected}`);
            if (options?.got !== undefined)
                facts.push(`got: '${options.got}'`);
            super([
                facts.length ? `${message}, (${facts.join(' | ')})` : message, options?.detail
            ].filter(Boolean).join(' '));
            this.name = new.target.name;
        }
    }
    /** A cryptocurrency class that is not valid, or does not support BIP38. */
    class CryptocurrencyError extends BIP38Error {
    }
    /** A network the cryptocurrency does not have. */
    class NetworkError extends BIP38Error {
    }
    /** A secp256k1 key or point that is not valid. */
    class Secp256k1Error extends BIP38Error {
    }
    /** A Wallet Import Format (WIF) key, encrypted WIF or WIF type that is not valid. */
    class WIFError extends BIP38Error {
    }
    /** A wrong passphrase, or an intermediate code (passphrase...) that is not valid. */
    class PassphraseError extends BIP38Error {
    }

    /**
     * Hex, bytes and number utilities.
     * @module
     */
    const _0n$3 = /* @__PURE__ */ BigInt(0);
    const _1n$3 = /* @__PURE__ */ BigInt(1);
    // tmp name until v2
    function _abool2(value, title = '') {
        if (typeof value !== 'boolean') {
            const prefix = title && `"${title}"`;
            throw new Error(prefix + 'expected boolean, got type=' + typeof value);
        }
        return value;
    }
    // tmp name until v2
    /** Asserts something is Uint8Array. */
    function _abytes2(value, length, title = '') {
        const bytes = isBytes$1(value);
        const len = value?.length;
        const needsLen = length !== undefined;
        if (!bytes || (needsLen && len !== length)) {
            const prefix = title && `"${title}" `;
            const ofLen = needsLen ? ` of length ${length}` : '';
            const got = bytes ? `length=${len}` : `type=${typeof value}`;
            throw new Error(prefix + 'expected Uint8Array' + ofLen + ', got ' + got);
        }
        return value;
    }
    // Used in weierstrass, der
    function numberToHexUnpadded(num) {
        const hex = num.toString(16);
        return hex.length & 1 ? '0' + hex : hex;
    }
    function hexToNumber(hex) {
        if (typeof hex !== 'string')
            throw new Error('hex string expected, got ' + typeof hex);
        return hex === '' ? _0n$3 : BigInt('0x' + hex); // Big Endian
    }
    // BE: Big Endian, LE: Little Endian
    function bytesToNumberBE(bytes) {
        return hexToNumber(bytesToHex(bytes));
    }
    function bytesToNumberLE(bytes) {
        abytes$1(bytes);
        return hexToNumber(bytesToHex(Uint8Array.from(bytes).reverse()));
    }
    function numberToBytesBE(n, len) {
        return hexToBytes(n.toString(16).padStart(len * 2, '0'));
    }
    function numberToBytesLE(n, len) {
        return numberToBytesBE(n, len).reverse();
    }
    /**
     * Takes hex string or Uint8Array, converts to Uint8Array.
     * Validates output length.
     * Will throw error for other types.
     * @param title descriptive title for an error e.g. 'secret key'
     * @param hex hex string or Uint8Array
     * @param expectedLength optional, will compare to result array's length
     * @returns
     */
    function ensureBytes(title, hex, expectedLength) {
        let res;
        if (typeof hex === 'string') {
            try {
                res = hexToBytes(hex);
            }
            catch (e) {
                throw new Error(title + ' must be hex string or Uint8Array, cause: ' + e);
            }
        }
        else if (isBytes$1(hex)) {
            // Uint8Array.from() instead of hash.slice() because node.js Buffer
            // is instance of Uint8Array, and its slice() creates **mutable** copy
            res = Uint8Array.from(hex);
        }
        else {
            throw new Error(title + ' must be hex string or Uint8Array');
        }
        const len = res.length;
        if (typeof expectedLength === 'number' && len !== expectedLength)
            throw new Error(title + ' of length ' + expectedLength + ' expected, got ' + len);
        return res;
    }
    /**
     * @example utf8ToBytes('abc') // new Uint8Array([97, 98, 99])
     */
    // export const utf8ToBytes: typeof utf8ToBytes_ = utf8ToBytes_;
    /**
     * Converts bytes to string using UTF8 encoding.
     * @example bytesToUtf8(Uint8Array.from([97, 98, 99])) // 'abc'
     */
    // export const bytesToUtf8: typeof bytesToUtf8_ = bytesToUtf8_;
    // Is positive bigint
    const isPosBig = (n) => typeof n === 'bigint' && _0n$3 <= n;
    function inRange(n, min, max) {
        return isPosBig(n) && isPosBig(min) && isPosBig(max) && min <= n && n < max;
    }
    /**
     * Asserts min <= n < max. NOTE: It's < max and not <= max.
     * @example
     * aInRange('x', x, 1n, 256n); // would assume x is in (1n..255n)
     */
    function aInRange(title, n, min, max) {
        // Why min <= n < max and not a (min < n < max) OR b (min <= n <= max)?
        // consider P=256n, min=0n, max=P
        // - a for min=0 would require -1:          `inRange('x', x, -1n, P)`
        // - b would commonly require subtraction:  `inRange('x', x, 0n, P - 1n)`
        // - our way is the cleanest:               `inRange('x', x, 0n, P)
        if (!inRange(n, min, max))
            throw new Error('expected valid ' + title + ': ' + min + ' <= n < ' + max + ', got ' + n);
    }
    // Bit operations
    /**
     * Calculates amount of bits in a bigint.
     * Same as `n.toString(2).length`
     * TODO: merge with nLength in modular
     */
    function bitLen(n) {
        let len;
        for (len = 0; n > _0n$3; n >>= _1n$3, len += 1)
            ;
        return len;
    }
    /**
     * Calculate mask for N bits. Not using ** operator with bigints because of old engines.
     * Same as BigInt(`0b${Array(i).fill('1').join('')}`)
     */
    const bitMask = (n) => (_1n$3 << BigInt(n)) - _1n$3;
    /**
     * Minimal HMAC-DRBG from NIST 800-90 for RFC6979 sigs.
     * @returns function that will call DRBG until 2nd arg returns something meaningful
     * @example
     *   const drbg = createHmacDRBG<Key>(32, 32, hmac);
     *   drbg(seed, bytesToKey); // bytesToKey must return Key or undefined
     */
    function createHmacDrbg(hashLen, qByteLen, hmacFn) {
        if (typeof hashLen !== 'number' || hashLen < 2)
            throw new Error('hashLen must be a number');
        if (typeof qByteLen !== 'number' || qByteLen < 2)
            throw new Error('qByteLen must be a number');
        if (typeof hmacFn !== 'function')
            throw new Error('hmacFn must be a function');
        // Step B, Step C: set hashLen to 8*ceil(hlen/8)
        const u8n = (len) => new Uint8Array(len); // creates Uint8Array
        const u8of = (byte) => Uint8Array.of(byte); // another shortcut
        let v = u8n(hashLen); // Minimal non-full-spec HMAC-DRBG from NIST 800-90 for RFC6979 sigs.
        let k = u8n(hashLen); // Steps B and C of RFC6979 3.2: set hashLen, in our case always same
        let i = 0; // Iterations counter, will throw when over 1000
        const reset = () => {
            v.fill(1);
            k.fill(0);
            i = 0;
        };
        const h = (...b) => hmacFn(k, v, ...b); // hmac(k)(v, ...values)
        const reseed = (seed = u8n(0)) => {
            // HMAC-DRBG reseed() function. Steps D-G
            k = h(u8of(0x00), seed); // k = hmac(k || v || 0x00 || seed)
            v = h(); // v = hmac(k || v)
            if (seed.length === 0)
                return;
            k = h(u8of(0x01), seed); // k = hmac(k || v || 0x01 || seed)
            v = h(); // v = hmac(k || v)
        };
        const gen = () => {
            // HMAC-DRBG generate() function
            if (i++ >= 1000)
                throw new Error('drbg: tried 1000 values');
            let len = 0;
            const out = [];
            while (len < qByteLen) {
                v = h();
                const sl = v.slice();
                out.push(sl);
                len += v.length;
            }
            return concatBytes$1(...out);
        };
        const genUntil = (seed, pred) => {
            reset();
            reseed(seed); // Steps D-G
            let res = undefined; // Step H: grind until k is in [1..n-1]
            while (!(res = pred(gen())))
                reseed();
            reset();
            return res;
        };
        return genUntil;
    }
    function _validateObject(object, fields, optFields = {}) {
        if (!object || typeof object !== 'object')
            throw new Error('expected valid options object');
        function checkField(fieldName, expectedType, isOpt) {
            const val = object[fieldName];
            if (isOpt && val === undefined)
                return;
            const current = typeof val;
            if (current !== expectedType || val === null)
                throw new Error(`param "${fieldName}" is invalid: expected ${expectedType}, got ${current}`);
        }
        Object.entries(fields).forEach(([k, v]) => checkField(k, v, false));
        Object.entries(optFields).forEach(([k, v]) => checkField(k, v, true));
    }
    /**
     * Memoizes (caches) computation result.
     * Uses WeakMap: the value is going auto-cleaned by GC after last reference is removed.
     */
    function memoized(fn) {
        const map = new WeakMap();
        return (arg, ...args) => {
            const val = map.get(arg);
            if (val !== undefined)
                return val;
            const computed = fn(arg, ...args);
            map.set(arg, computed);
            return computed;
        };
    }

    /**
     * Utils for modular division and fields.
     * Field over 11 is a finite (Galois) field is integer number operations `mod 11`.
     * There is no division: it is replaced by modular multiplicative inverse.
     * @module
     */
    // prettier-ignore
    const _0n$2 = BigInt(0), _1n$2 = BigInt(1), _2n$2 = /* @__PURE__ */ BigInt(2), _3n$1 = /* @__PURE__ */ BigInt(3);
    // prettier-ignore
    const _4n$1 = /* @__PURE__ */ BigInt(4), _5n = /* @__PURE__ */ BigInt(5), _7n = /* @__PURE__ */ BigInt(7);
    // prettier-ignore
    const _8n = /* @__PURE__ */ BigInt(8), _9n = /* @__PURE__ */ BigInt(9), _16n = /* @__PURE__ */ BigInt(16);
    // Calculates a modulo b
    function mod(a, b) {
        const result = a % b;
        return result >= _0n$2 ? result : b + result;
    }
    /** Does `x^(2^power)` mod p. `pow2(30, 4)` == `30^(2^4)` */
    function pow2(x, power, modulo) {
        let res = x;
        while (power-- > _0n$2) {
            res *= res;
            res %= modulo;
        }
        return res;
    }
    /**
     * Inverses number over modulo.
     * Implemented using [Euclidean GCD](https://brilliant.org/wiki/extended-euclidean-algorithm/).
     */
    function invert(number, modulo) {
        if (number === _0n$2)
            throw new Error('invert: expected non-zero number');
        if (modulo <= _0n$2)
            throw new Error('invert: expected positive modulus, got ' + modulo);
        // Fermat's little theorem "CT-like" version inv(n) = n^(m-2) mod m is 30x slower.
        let a = mod(number, modulo);
        let b = modulo;
        // prettier-ignore
        let x = _0n$2, u = _1n$2;
        while (a !== _0n$2) {
            // JIT applies optimization if those two lines follow each other
            const q = b / a;
            const r = b % a;
            const m = x - u * q;
            // prettier-ignore
            b = a, a = r, x = u, u = m;
        }
        const gcd = b;
        if (gcd !== _1n$2)
            throw new Error('invert: does not exist');
        return mod(x, modulo);
    }
    function assertIsSquare(Fp, root, n) {
        if (!Fp.eql(Fp.sqr(root), n))
            throw new Error('Cannot find square root');
    }
    // Not all roots are possible! Example which will throw:
    // const NUM =
    // n = 72057594037927816n;
    // Fp = Field(BigInt('0x1a0111ea397fe69a4b1ba7b6434bacd764774b84f38512bf6730d2a0f6b0f6241eabfffeb153ffffb9feffffffffaaab'));
    function sqrt3mod4(Fp, n) {
        const p1div4 = (Fp.ORDER + _1n$2) / _4n$1;
        const root = Fp.pow(n, p1div4);
        assertIsSquare(Fp, root, n);
        return root;
    }
    function sqrt5mod8(Fp, n) {
        const p5div8 = (Fp.ORDER - _5n) / _8n;
        const n2 = Fp.mul(n, _2n$2);
        const v = Fp.pow(n2, p5div8);
        const nv = Fp.mul(n, v);
        const i = Fp.mul(Fp.mul(nv, _2n$2), v);
        const root = Fp.mul(nv, Fp.sub(i, Fp.ONE));
        assertIsSquare(Fp, root, n);
        return root;
    }
    // Based on RFC9380, Kong algorithm
    // prettier-ignore
    function sqrt9mod16(P) {
        const Fp_ = Field(P);
        const tn = tonelliShanks(P);
        const c1 = tn(Fp_, Fp_.neg(Fp_.ONE)); //  1. c1 = sqrt(-1) in F, i.e., (c1^2) == -1 in F
        const c2 = tn(Fp_, c1); //  2. c2 = sqrt(c1) in F, i.e., (c2^2) == c1 in F
        const c3 = tn(Fp_, Fp_.neg(c1)); //  3. c3 = sqrt(-c1) in F, i.e., (c3^2) == -c1 in F
        const c4 = (P + _7n) / _16n; //  4. c4 = (q + 7) / 16        # Integer arithmetic
        return (Fp, n) => {
            let tv1 = Fp.pow(n, c4); //  1. tv1 = x^c4
            let tv2 = Fp.mul(tv1, c1); //  2. tv2 = c1 * tv1
            const tv3 = Fp.mul(tv1, c2); //  3. tv3 = c2 * tv1
            const tv4 = Fp.mul(tv1, c3); //  4. tv4 = c3 * tv1
            const e1 = Fp.eql(Fp.sqr(tv2), n); //  5.  e1 = (tv2^2) == x
            const e2 = Fp.eql(Fp.sqr(tv3), n); //  6.  e2 = (tv3^2) == x
            tv1 = Fp.cmov(tv1, tv2, e1); //  7. tv1 = CMOV(tv1, tv2, e1)  # Select tv2 if (tv2^2) == x
            tv2 = Fp.cmov(tv4, tv3, e2); //  8. tv2 = CMOV(tv4, tv3, e2)  # Select tv3 if (tv3^2) == x
            const e3 = Fp.eql(Fp.sqr(tv2), n); //  9.  e3 = (tv2^2) == x
            const root = Fp.cmov(tv1, tv2, e3); // 10.  z = CMOV(tv1, tv2, e3)   # Select sqrt from tv1 & tv2
            assertIsSquare(Fp, root, n);
            return root;
        };
    }
    /**
     * Tonelli-Shanks square root search algorithm.
     * 1. https://eprint.iacr.org/2012/685.pdf (page 12)
     * 2. Square Roots from 1; 24, 51, 10 to Dan Shanks
     * @param P field order
     * @returns function that takes field Fp (created from P) and number n
     */
    function tonelliShanks(P) {
        // Initialization (precomputation).
        // Caching initialization could boost perf by 7%.
        if (P < _3n$1)
            throw new Error('sqrt is not defined for small field');
        // Factor P - 1 = Q * 2^S, where Q is odd
        let Q = P - _1n$2;
        let S = 0;
        while (Q % _2n$2 === _0n$2) {
            Q /= _2n$2;
            S++;
        }
        // Find the first quadratic non-residue Z >= 2
        let Z = _2n$2;
        const _Fp = Field(P);
        while (FpLegendre(_Fp, Z) === 1) {
            // Basic primality test for P. After x iterations, chance of
            // not finding quadratic non-residue is 2^x, so 2^1000.
            if (Z++ > 1000)
                throw new Error('Cannot find square root: probably non-prime P');
        }
        // Fast-path; usually done before Z, but we do "primality test".
        if (S === 1)
            return sqrt3mod4;
        // Slow-path
        // TODO: test on Fp2 and others
        let cc = _Fp.pow(Z, Q); // c = z^Q
        const Q1div2 = (Q + _1n$2) / _2n$2;
        return function tonelliSlow(Fp, n) {
            if (Fp.is0(n))
                return n;
            // Check if n is a quadratic residue using Legendre symbol
            if (FpLegendre(Fp, n) !== 1)
                throw new Error('Cannot find square root');
            // Initialize variables for the main loop
            let M = S;
            let c = Fp.mul(Fp.ONE, cc); // c = z^Q, move cc from field _Fp into field Fp
            let t = Fp.pow(n, Q); // t = n^Q, first guess at the fudge factor
            let R = Fp.pow(n, Q1div2); // R = n^((Q+1)/2), first guess at the square root
            // Main loop
            // while t != 1
            while (!Fp.eql(t, Fp.ONE)) {
                if (Fp.is0(t))
                    return Fp.ZERO; // if t=0 return R=0
                let i = 1;
                // Find the smallest i >= 1 such that t^(2^i) ≡ 1 (mod P)
                let t_tmp = Fp.sqr(t); // t^(2^1)
                while (!Fp.eql(t_tmp, Fp.ONE)) {
                    i++;
                    t_tmp = Fp.sqr(t_tmp); // t^(2^2)...
                    if (i === M)
                        throw new Error('Cannot find square root');
                }
                // Calculate the exponent for b: 2^(M - i - 1)
                const exponent = _1n$2 << BigInt(M - i - 1); // bigint is important
                const b = Fp.pow(c, exponent); // b = 2^(M - i - 1)
                // Update variables
                M = i;
                c = Fp.sqr(b); // c = b^2
                t = Fp.mul(t, c); // t = (t * b^2)
                R = Fp.mul(R, b); // R = R*b
            }
            return R;
        };
    }
    /**
     * Square root for a finite field. Will try optimized versions first:
     *
     * 1. P ≡ 3 (mod 4)
     * 2. P ≡ 5 (mod 8)
     * 3. P ≡ 9 (mod 16)
     * 4. Tonelli-Shanks algorithm
     *
     * Different algorithms can give different roots, it is up to user to decide which one they want.
     * For example there is FpSqrtOdd/FpSqrtEven to choice root based on oddness (used for hash-to-curve).
     */
    function FpSqrt(P) {
        // P ≡ 3 (mod 4) => √n = n^((P+1)/4)
        if (P % _4n$1 === _3n$1)
            return sqrt3mod4;
        // P ≡ 5 (mod 8) => Atkin algorithm, page 10 of https://eprint.iacr.org/2012/685.pdf
        if (P % _8n === _5n)
            return sqrt5mod8;
        // P ≡ 9 (mod 16) => Kong algorithm, page 11 of https://eprint.iacr.org/2012/685.pdf (algorithm 4)
        if (P % _16n === _9n)
            return sqrt9mod16(P);
        // Tonelli-Shanks algorithm
        return tonelliShanks(P);
    }
    // prettier-ignore
    const FIELD_FIELDS = [
        'create', 'isValid', 'is0', 'neg', 'inv', 'sqrt', 'sqr',
        'eql', 'add', 'sub', 'mul', 'pow', 'div',
        'addN', 'subN', 'mulN', 'sqrN'
    ];
    function validateField(field) {
        const initial = {
            ORDER: 'bigint',
            MASK: 'bigint',
            BYTES: 'number',
            BITS: 'number',
        };
        const opts = FIELD_FIELDS.reduce((map, val) => {
            map[val] = 'function';
            return map;
        }, initial);
        _validateObject(field, opts);
        // const max = 16384;
        // if (field.BYTES < 1 || field.BYTES > max) throw new Error('invalid field');
        // if (field.BITS < 1 || field.BITS > 8 * max) throw new Error('invalid field');
        return field;
    }
    // Generic field functions
    /**
     * Same as `pow` but for Fp: non-constant-time.
     * Unsafe in some contexts: uses ladder, so can expose bigint bits.
     */
    function FpPow(Fp, num, power) {
        if (power < _0n$2)
            throw new Error('invalid exponent, negatives unsupported');
        if (power === _0n$2)
            return Fp.ONE;
        if (power === _1n$2)
            return num;
        let p = Fp.ONE;
        let d = num;
        while (power > _0n$2) {
            if (power & _1n$2)
                p = Fp.mul(p, d);
            d = Fp.sqr(d);
            power >>= _1n$2;
        }
        return p;
    }
    /**
     * Efficiently invert an array of Field elements.
     * Exception-free. Will return `undefined` for 0 elements.
     * @param passZero map 0 to 0 (instead of undefined)
     */
    function FpInvertBatch(Fp, nums, passZero = false) {
        const inverted = new Array(nums.length).fill(passZero ? Fp.ZERO : undefined);
        // Walk from first to last, multiply them by each other MOD p
        const multipliedAcc = nums.reduce((acc, num, i) => {
            if (Fp.is0(num))
                return acc;
            inverted[i] = acc;
            return Fp.mul(acc, num);
        }, Fp.ONE);
        // Invert last element
        const invertedAcc = Fp.inv(multipliedAcc);
        // Walk from last to first, multiply them by inverted each other MOD p
        nums.reduceRight((acc, num, i) => {
            if (Fp.is0(num))
                return acc;
            inverted[i] = Fp.mul(acc, inverted[i]);
            return Fp.mul(acc, num);
        }, invertedAcc);
        return inverted;
    }
    /**
     * Legendre symbol.
     * Legendre constant is used to calculate Legendre symbol (a | p)
     * which denotes the value of a^((p-1)/2) (mod p).
     *
     * * (a | p) ≡ 1    if a is a square (mod p), quadratic residue
     * * (a | p) ≡ -1   if a is not a square (mod p), quadratic non residue
     * * (a | p) ≡ 0    if a ≡ 0 (mod p)
     */
    function FpLegendre(Fp, n) {
        // We can use 3rd argument as optional cache of this value
        // but seems unneeded for now. The operation is very fast.
        const p1mod2 = (Fp.ORDER - _1n$2) / _2n$2;
        const powered = Fp.pow(n, p1mod2);
        const yes = Fp.eql(powered, Fp.ONE);
        const zero = Fp.eql(powered, Fp.ZERO);
        const no = Fp.eql(powered, Fp.neg(Fp.ONE));
        if (!yes && !zero && !no)
            throw new Error('invalid Legendre symbol result');
        return yes ? 1 : zero ? 0 : -1;
    }
    // CURVE.n lengths
    function nLength(n, nBitLength) {
        // Bit size, byte size of CURVE.n
        if (nBitLength !== undefined)
            anumber(nBitLength);
        const _nBitLength = nBitLength !== undefined ? nBitLength : n.toString(2).length;
        const nByteLength = Math.ceil(_nBitLength / 8);
        return { nBitLength: _nBitLength, nByteLength };
    }
    /**
     * Creates a finite field. Major performance optimizations:
     * * 1. Denormalized operations like mulN instead of mul.
     * * 2. Identical object shape: never add or remove keys.
     * * 3. `Object.freeze`.
     * Fragile: always run a benchmark on a change.
     * Security note: operations don't check 'isValid' for all elements for performance reasons,
     * it is caller responsibility to check this.
     * This is low-level code, please make sure you know what you're doing.
     *
     * Note about field properties:
     * * CHARACTERISTIC p = prime number, number of elements in main subgroup.
     * * ORDER q = similar to cofactor in curves, may be composite `q = p^m`.
     *
     * @param ORDER field order, probably prime, or could be composite
     * @param bitLen how many bits the field consumes
     * @param isLE (default: false) if encoding / decoding should be in little-endian
     * @param redef optional faster redefinitions of sqrt and other methods
     */
    function Field(ORDER, bitLenOrOpts, // TODO: use opts only in v2?
    isLE = false, opts = {}) {
        if (ORDER <= _0n$2)
            throw new Error('invalid field: expected ORDER > 0, got ' + ORDER);
        let _nbitLength = undefined;
        let _sqrt = undefined;
        let modFromBytes = false;
        let allowedLengths = undefined;
        if (typeof bitLenOrOpts === 'object' && bitLenOrOpts != null) {
            if (opts.sqrt || isLE)
                throw new Error('cannot specify opts in two arguments');
            const _opts = bitLenOrOpts;
            if (_opts.BITS)
                _nbitLength = _opts.BITS;
            if (_opts.sqrt)
                _sqrt = _opts.sqrt;
            if (typeof _opts.isLE === 'boolean')
                isLE = _opts.isLE;
            if (typeof _opts.modFromBytes === 'boolean')
                modFromBytes = _opts.modFromBytes;
            allowedLengths = _opts.allowedLengths;
        }
        else {
            if (typeof bitLenOrOpts === 'number')
                _nbitLength = bitLenOrOpts;
            if (opts.sqrt)
                _sqrt = opts.sqrt;
        }
        const { nBitLength: BITS, nByteLength: BYTES } = nLength(ORDER, _nbitLength);
        if (BYTES > 2048)
            throw new Error('invalid field: expected ORDER of <= 2048 bytes');
        let sqrtP; // cached sqrtP
        const f = Object.freeze({
            ORDER,
            isLE,
            BITS,
            BYTES,
            MASK: bitMask(BITS),
            ZERO: _0n$2,
            ONE: _1n$2,
            allowedLengths: allowedLengths,
            create: (num) => mod(num, ORDER),
            isValid: (num) => {
                if (typeof num !== 'bigint')
                    throw new Error('invalid field element: expected bigint, got ' + typeof num);
                return _0n$2 <= num && num < ORDER; // 0 is valid element, but it's not invertible
            },
            is0: (num) => num === _0n$2,
            // is valid and invertible
            isValidNot0: (num) => !f.is0(num) && f.isValid(num),
            isOdd: (num) => (num & _1n$2) === _1n$2,
            neg: (num) => mod(-num, ORDER),
            eql: (lhs, rhs) => lhs === rhs,
            sqr: (num) => mod(num * num, ORDER),
            add: (lhs, rhs) => mod(lhs + rhs, ORDER),
            sub: (lhs, rhs) => mod(lhs - rhs, ORDER),
            mul: (lhs, rhs) => mod(lhs * rhs, ORDER),
            pow: (num, power) => FpPow(f, num, power),
            div: (lhs, rhs) => mod(lhs * invert(rhs, ORDER), ORDER),
            // Same as above, but doesn't normalize
            sqrN: (num) => num * num,
            addN: (lhs, rhs) => lhs + rhs,
            subN: (lhs, rhs) => lhs - rhs,
            mulN: (lhs, rhs) => lhs * rhs,
            inv: (num) => invert(num, ORDER),
            sqrt: _sqrt ||
                ((n) => {
                    if (!sqrtP)
                        sqrtP = FpSqrt(ORDER);
                    return sqrtP(f, n);
                }),
            toBytes: (num) => (isLE ? numberToBytesLE(num, BYTES) : numberToBytesBE(num, BYTES)),
            fromBytes: (bytes, skipValidation = true) => {
                if (allowedLengths) {
                    if (!allowedLengths.includes(bytes.length) || bytes.length > BYTES) {
                        throw new Error('Field.fromBytes: expected ' + allowedLengths + ' bytes, got ' + bytes.length);
                    }
                    const padded = new Uint8Array(BYTES);
                    // isLE add 0 to right, !isLE to the left.
                    padded.set(bytes, isLE ? 0 : padded.length - bytes.length);
                    bytes = padded;
                }
                if (bytes.length !== BYTES)
                    throw new Error('Field.fromBytes: expected ' + BYTES + ' bytes, got ' + bytes.length);
                let scalar = isLE ? bytesToNumberLE(bytes) : bytesToNumberBE(bytes);
                if (modFromBytes)
                    scalar = mod(scalar, ORDER);
                if (!skipValidation)
                    if (!f.isValid(scalar))
                        throw new Error('invalid field element: outside of range 0..ORDER');
                // NOTE: we don't validate scalar here, please use isValid. This done such way because some
                // protocol may allow non-reduced scalar that reduced later or changed some other way.
                return scalar;
            },
            // TODO: we don't need it here, move out to separate fn
            invertBatch: (lst) => FpInvertBatch(f, lst),
            // We can't move this out because Fp6, Fp12 implement it
            // and it's unclear what to return in there.
            cmov: (a, b, c) => (c ? b : a),
        });
        return Object.freeze(f);
    }
    /**
     * Returns total number of bytes consumed by the field element.
     * For example, 32 bytes for usual 256-bit weierstrass curve.
     * @param fieldOrder number of field elements, usually CURVE.n
     * @returns byte length of field
     */
    function getFieldBytesLength(fieldOrder) {
        if (typeof fieldOrder !== 'bigint')
            throw new Error('field order must be bigint');
        const bitLength = fieldOrder.toString(2).length;
        return Math.ceil(bitLength / 8);
    }
    /**
     * Returns minimal amount of bytes that can be safely reduced
     * by field order.
     * Should be 2^-128 for 128-bit curve such as P256.
     * @param fieldOrder number of field elements, usually CURVE.n
     * @returns byte length of target hash
     */
    function getMinHashLength(fieldOrder) {
        const length = getFieldBytesLength(fieldOrder);
        return length + Math.ceil(length / 2);
    }
    /**
     * "Constant-time" private key generation utility.
     * Can take (n + n/2) or more bytes of uniform input e.g. from CSPRNG or KDF
     * and convert them into private scalar, with the modulo bias being negligible.
     * Needs at least 48 bytes of input for 32-byte private key.
     * https://research.kudelskisecurity.com/2020/07/28/the-definitive-guide-to-modulo-bias-and-how-to-avoid-it/
     * FIPS 186-5, A.2 https://csrc.nist.gov/publications/detail/fips/186/5/final
     * RFC 9380, https://www.rfc-editor.org/rfc/rfc9380#section-5
     * @param hash hash output from SHA3 or a similar function
     * @param groupOrder size of subgroup - (e.g. secp256k1.CURVE.n)
     * @param isLE interpret hash bytes as LE num
     * @returns valid private scalar
     */
    function mapHashToField(key, fieldOrder, isLE = false) {
        const len = key.length;
        const fieldLen = getFieldBytesLength(fieldOrder);
        const minLen = getMinHashLength(fieldOrder);
        // No small numbers: need to understand bias story. No huge numbers: easier to detect JS timings.
        if (len < 16 || len < minLen || len > 1024)
            throw new Error('expected ' + minLen + '-1024 bytes of input, got ' + len);
        const num = isLE ? bytesToNumberLE(key) : bytesToNumberBE(key);
        // `mod(x, 11)` can sometimes produce 0. `mod(x, 10) + 1` is the same, but no 0
        const reduced = mod(num, fieldOrder - _1n$2) + _1n$2;
        return isLE ? numberToBytesLE(reduced, fieldLen) : numberToBytesBE(reduced, fieldLen);
    }

    /**
     * Methods for elliptic curve multiplication by scalars.
     * Contains wNAF, pippenger.
     * @module
     */
    const _0n$1 = BigInt(0);
    const _1n$1 = BigInt(1);
    function negateCt(condition, item) {
        const neg = item.negate();
        return condition ? neg : item;
    }
    /**
     * Takes a bunch of Projective Points but executes only one
     * inversion on all of them. Inversion is very slow operation,
     * so this improves performance massively.
     * Optimization: converts a list of projective points to a list of identical points with Z=1.
     */
    function normalizeZ(c, points) {
        const invertedZs = FpInvertBatch(c.Fp, points.map((p) => p.Z));
        return points.map((p, i) => c.fromAffine(p.toAffine(invertedZs[i])));
    }
    function validateW(W, bits) {
        if (!Number.isSafeInteger(W) || W <= 0 || W > bits)
            throw new Error('invalid window size, expected [1..' + bits + '], got W=' + W);
    }
    function calcWOpts(W, scalarBits) {
        validateW(W, scalarBits);
        const windows = Math.ceil(scalarBits / W) + 1; // W=8 33. Not 32, because we skip zero
        const windowSize = 2 ** (W - 1); // W=8 128. Not 256, because we skip zero
        const maxNumber = 2 ** W; // W=8 256
        const mask = bitMask(W); // W=8 255 == mask 0b11111111
        const shiftBy = BigInt(W); // W=8 8
        return { windows, windowSize, mask, maxNumber, shiftBy };
    }
    function calcOffsets(n, window, wOpts) {
        const { windowSize, mask, maxNumber, shiftBy } = wOpts;
        let wbits = Number(n & mask); // extract W bits.
        let nextN = n >> shiftBy; // shift number by W bits.
        // What actually happens here:
        // const highestBit = Number(mask ^ (mask >> 1n));
        // let wbits2 = wbits - 1; // skip zero
        // if (wbits2 & highestBit) { wbits2 ^= Number(mask); // (~);
        // split if bits > max: +224 => 256-32
        if (wbits > windowSize) {
            // we skip zero, which means instead of `>= size-1`, we do `> size`
            wbits -= maxNumber; // -32, can be maxNumber - wbits, but then we need to set isNeg here.
            nextN += _1n$1; // +256 (carry)
        }
        const offsetStart = window * windowSize;
        const offset = offsetStart + Math.abs(wbits) - 1; // -1 because we skip zero
        const isZero = wbits === 0; // is current window slice a 0?
        const isNeg = wbits < 0; // is current window slice negative?
        const isNegF = window % 2 !== 0; // fake random statement for noise
        const offsetF = offsetStart; // fake offset for noise
        return { nextN, offset, isZero, isNeg, isNegF, offsetF };
    }
    function validateMSMPoints(points, c) {
        if (!Array.isArray(points))
            throw new Error('array expected');
        points.forEach((p, i) => {
            if (!(p instanceof c))
                throw new Error('invalid point at index ' + i);
        });
    }
    function validateMSMScalars(scalars, field) {
        if (!Array.isArray(scalars))
            throw new Error('array of scalars expected');
        scalars.forEach((s, i) => {
            if (!field.isValid(s))
                throw new Error('invalid scalar at index ' + i);
        });
    }
    // Since points in different groups cannot be equal (different object constructor),
    // we can have single place to store precomputes.
    // Allows to make points frozen / immutable.
    const pointPrecomputes = new WeakMap();
    const pointWindowSizes = new WeakMap();
    function getW(P) {
        // To disable precomputes:
        // return 1;
        return pointWindowSizes.get(P) || 1;
    }
    function assert0(n) {
        if (n !== _0n$1)
            throw new Error('invalid wNAF');
    }
    /**
     * Elliptic curve multiplication of Point by scalar. Fragile.
     * Table generation takes **30MB of ram and 10ms on high-end CPU**,
     * but may take much longer on slow devices. Actual generation will happen on
     * first call of `multiply()`. By default, `BASE` point is precomputed.
     *
     * Scalars should always be less than curve order: this should be checked inside of a curve itself.
     * Creates precomputation tables for fast multiplication:
     * - private scalar is split by fixed size windows of W bits
     * - every window point is collected from window's table & added to accumulator
     * - since windows are different, same point inside tables won't be accessed more than once per calc
     * - each multiplication is 'Math.ceil(CURVE_ORDER / 𝑊) + 1' point additions (fixed for any scalar)
     * - +1 window is neccessary for wNAF
     * - wNAF reduces table size: 2x less memory + 2x faster generation, but 10% slower multiplication
     *
     * @todo Research returning 2d JS array of windows, instead of a single window.
     * This would allow windows to be in different memory locations
     */
    class wNAF {
        // Parametrized with a given Point class (not individual point)
        constructor(Point, bits) {
            this.BASE = Point.BASE;
            this.ZERO = Point.ZERO;
            this.Fn = Point.Fn;
            this.bits = bits;
        }
        // non-const time multiplication ladder
        _unsafeLadder(elm, n, p = this.ZERO) {
            let d = elm;
            while (n > _0n$1) {
                if (n & _1n$1)
                    p = p.add(d);
                d = d.double();
                n >>= _1n$1;
            }
            return p;
        }
        /**
         * Creates a wNAF precomputation window. Used for caching.
         * Default window size is set by `utils.precompute()` and is equal to 8.
         * Number of precomputed points depends on the curve size:
         * 2^(𝑊−1) * (Math.ceil(𝑛 / 𝑊) + 1), where:
         * - 𝑊 is the window size
         * - 𝑛 is the bitlength of the curve order.
         * For a 256-bit curve and window size 8, the number of precomputed points is 128 * 33 = 4224.
         * @param point Point instance
         * @param W window size
         * @returns precomputed point tables flattened to a single array
         */
        precomputeWindow(point, W) {
            const { windows, windowSize } = calcWOpts(W, this.bits);
            const points = [];
            let p = point;
            let base = p;
            for (let window = 0; window < windows; window++) {
                base = p;
                points.push(base);
                // i=1, bc we skip 0
                for (let i = 1; i < windowSize; i++) {
                    base = base.add(p);
                    points.push(base);
                }
                p = base.double();
            }
            return points;
        }
        /**
         * Implements ec multiplication using precomputed tables and w-ary non-adjacent form.
         * More compact implementation:
         * https://github.com/paulmillr/noble-secp256k1/blob/47cb1669b6e506ad66b35fe7d76132ae97465da2/index.ts#L502-L541
         * @returns real and fake (for const-time) points
         */
        wNAF(W, precomputes, n) {
            // Scalar should be smaller than field order
            if (!this.Fn.isValid(n))
                throw new Error('invalid scalar');
            // Accumulators
            let p = this.ZERO;
            let f = this.BASE;
            // This code was first written with assumption that 'f' and 'p' will never be infinity point:
            // since each addition is multiplied by 2 ** W, it cannot cancel each other. However,
            // there is negate now: it is possible that negated element from low value
            // would be the same as high element, which will create carry into next window.
            // It's not obvious how this can fail, but still worth investigating later.
            const wo = calcWOpts(W, this.bits);
            for (let window = 0; window < wo.windows; window++) {
                // (n === _0n) is handled and not early-exited. isEven and offsetF are used for noise
                const { nextN, offset, isZero, isNeg, isNegF, offsetF } = calcOffsets(n, window, wo);
                n = nextN;
                if (isZero) {
                    // bits are 0: add garbage to fake point
                    // Important part for const-time getPublicKey: add random "noise" point to f.
                    f = f.add(negateCt(isNegF, precomputes[offsetF]));
                }
                else {
                    // bits are 1: add to result point
                    p = p.add(negateCt(isNeg, precomputes[offset]));
                }
            }
            assert0(n);
            // Return both real and fake points: JIT won't eliminate f.
            // At this point there is a way to F be infinity-point even if p is not,
            // which makes it less const-time: around 1 bigint multiply.
            return { p, f };
        }
        /**
         * Implements ec unsafe (non const-time) multiplication using precomputed tables and w-ary non-adjacent form.
         * @param acc accumulator point to add result of multiplication
         * @returns point
         */
        wNAFUnsafe(W, precomputes, n, acc = this.ZERO) {
            const wo = calcWOpts(W, this.bits);
            for (let window = 0; window < wo.windows; window++) {
                if (n === _0n$1)
                    break; // Early-exit, skip 0 value
                const { nextN, offset, isZero, isNeg } = calcOffsets(n, window, wo);
                n = nextN;
                if (isZero) {
                    // Window bits are 0: skip processing.
                    // Move to next window.
                    continue;
                }
                else {
                    const item = precomputes[offset];
                    acc = acc.add(isNeg ? item.negate() : item); // Re-using acc allows to save adds in MSM
                }
            }
            assert0(n);
            return acc;
        }
        getPrecomputes(W, point, transform) {
            // Calculate precomputes on a first run, reuse them after
            let comp = pointPrecomputes.get(point);
            if (!comp) {
                comp = this.precomputeWindow(point, W);
                if (W !== 1) {
                    // Doing transform outside of if brings 15% perf hit
                    if (typeof transform === 'function')
                        comp = transform(comp);
                    pointPrecomputes.set(point, comp);
                }
            }
            return comp;
        }
        cached(point, scalar, transform) {
            const W = getW(point);
            return this.wNAF(W, this.getPrecomputes(W, point, transform), scalar);
        }
        unsafe(point, scalar, transform, prev) {
            const W = getW(point);
            if (W === 1)
                return this._unsafeLadder(point, scalar, prev); // For W=1 ladder is ~x2 faster
            return this.wNAFUnsafe(W, this.getPrecomputes(W, point, transform), scalar, prev);
        }
        // We calculate precomputes for elliptic curve point multiplication
        // using windowed method. This specifies window size and
        // stores precomputed values. Usually only base point would be precomputed.
        createCache(P, W) {
            validateW(W, this.bits);
            pointWindowSizes.set(P, W);
            pointPrecomputes.delete(P);
        }
        hasCache(elm) {
            return getW(elm) !== 1;
        }
    }
    /**
     * Endomorphism-specific multiplication for Koblitz curves.
     * Cost: 128 dbl, 0-256 adds.
     */
    function mulEndoUnsafe(Point, point, k1, k2) {
        let acc = point;
        let p1 = Point.ZERO;
        let p2 = Point.ZERO;
        while (k1 > _0n$1 || k2 > _0n$1) {
            if (k1 & _1n$1)
                p1 = p1.add(acc);
            if (k2 & _1n$1)
                p2 = p2.add(acc);
            acc = acc.double();
            k1 >>= _1n$1;
            k2 >>= _1n$1;
        }
        return { p1, p2 };
    }
    /**
     * Pippenger algorithm for multi-scalar multiplication (MSM, Pa + Qb + Rc + ...).
     * 30x faster vs naive addition on L=4096, 10x faster than precomputes.
     * For N=254bit, L=1, it does: 1024 ADD + 254 DBL. For L=5: 1536 ADD + 254 DBL.
     * Algorithmically constant-time (for same L), even when 1 point + scalar, or when scalar = 0.
     * @param c Curve Point constructor
     * @param fieldN field over CURVE.N - important that it's not over CURVE.P
     * @param points array of L curve points
     * @param scalars array of L scalars (aka secret keys / bigints)
     */
    function pippenger(c, fieldN, points, scalars) {
        // If we split scalars by some window (let's say 8 bits), every chunk will only
        // take 256 buckets even if there are 4096 scalars, also re-uses double.
        // TODO:
        // - https://eprint.iacr.org/2024/750.pdf
        // - https://tches.iacr.org/index.php/TCHES/article/view/10287
        // 0 is accepted in scalars
        validateMSMPoints(points, c);
        validateMSMScalars(scalars, fieldN);
        const plength = points.length;
        const slength = scalars.length;
        if (plength !== slength)
            throw new Error('arrays of points and scalars must have equal length');
        // if (plength === 0) throw new Error('array must be of length >= 2');
        const zero = c.ZERO;
        const wbits = bitLen(BigInt(plength));
        let windowSize = 1; // bits
        if (wbits > 12)
            windowSize = wbits - 3;
        else if (wbits > 4)
            windowSize = wbits - 2;
        else if (wbits > 0)
            windowSize = 2;
        const MASK = bitMask(windowSize);
        const buckets = new Array(Number(MASK) + 1).fill(zero); // +1 for zero array
        const lastBits = Math.floor((fieldN.BITS - 1) / windowSize) * windowSize;
        let sum = zero;
        for (let i = lastBits; i >= 0; i -= windowSize) {
            buckets.fill(zero);
            for (let j = 0; j < slength; j++) {
                const scalar = scalars[j];
                const wbits = Number((scalar >> BigInt(i)) & MASK);
                buckets[wbits] = buckets[wbits].add(points[j]);
            }
            let resI = zero; // not using this will do small speed-up, but will lose ct
            // Skip first bucket, because it is zero
            for (let j = buckets.length - 1, sumI = zero; j > 0; j--) {
                sumI = sumI.add(buckets[j]);
                resI = resI.add(sumI);
            }
            sum = sum.add(resI);
            if (i !== 0)
                for (let j = 0; j < windowSize; j++)
                    sum = sum.double();
        }
        return sum;
    }
    function createField(order, field, isLE) {
        if (field) {
            if (field.ORDER !== order)
                throw new Error('Field.ORDER must match order: Fp == p, Fn == n');
            validateField(field);
            return field;
        }
        else {
            return Field(order, { isLE });
        }
    }
    /** Validates CURVE opts and creates fields */
    function _createCurveFields(type, CURVE, curveOpts = {}, FpFnLE) {
        if (FpFnLE === undefined)
            FpFnLE = type === 'edwards';
        if (!CURVE || typeof CURVE !== 'object')
            throw new Error(`expected valid ${type} CURVE object`);
        for (const p of ['p', 'n', 'h']) {
            const val = CURVE[p];
            if (!(typeof val === 'bigint' && val > _0n$1))
                throw new Error(`CURVE.${p} must be positive bigint`);
        }
        const Fp = createField(CURVE.p, curveOpts.Fp, FpFnLE);
        const Fn = createField(CURVE.n, curveOpts.Fn, FpFnLE);
        const _b = type === 'weierstrass' ? 'b' : 'd';
        const params = ['Gx', 'Gy', 'a', _b];
        for (const p of params) {
            // @ts-ignore
            if (!Fp.isValid(CURVE[p]))
                throw new Error(`CURVE.${p} must be valid field element of CURVE.Fp`);
        }
        CURVE = Object.freeze(Object.assign({}, CURVE));
        return { CURVE, Fp, Fn };
    }

    /**
     * Short Weierstrass curve methods. The formula is: y² = x³ + ax + b.
     *
     * ### Design rationale for types
     *
     * * Interaction between classes from different curves should fail:
     *   `k256.Point.BASE.add(p256.Point.BASE)`
     * * For this purpose we want to use `instanceof` operator, which is fast and works during runtime
     * * Different calls of `curve()` would return different classes -
     *   `curve(params) !== curve(params)`: if somebody decided to monkey-patch their curve,
     *   it won't affect others
     *
     * TypeScript can't infer types for classes created inside a function. Classes is one instance
     * of nominative types in TypeScript and interfaces only check for shape, so it's hard to create
     * unique type for every function call.
     *
     * We can use generic types via some param, like curve opts, but that would:
     *     1. Enable interaction between `curve(params)` and `curve(params)` (curves of same params)
     *     which is hard to debug.
     *     2. Params can be generic and we can't enforce them to be constant value:
     *     if somebody creates curve from non-constant params,
     *     it would be allowed to interact with other curves with non-constant params
     *
     * @todo https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-7.html#unique-symbol
     * @module
     */
    // We construct basis in such way that den is always positive and equals n, but num sign depends on basis (not on secret value)
    const divNearest = (num, den) => (num + (num >= 0 ? den : -den) / _2n$1) / den;
    /**
     * Splits scalar for GLV endomorphism.
     */
    function _splitEndoScalar(k, basis, n) {
        // Split scalar into two such that part is ~half bits: `abs(part) < sqrt(N)`
        // Since part can be negative, we need to do this on point.
        // TODO: verifyScalar function which consumes lambda
        const [[a1, b1], [a2, b2]] = basis;
        const c1 = divNearest(b2 * k, n);
        const c2 = divNearest(-b1 * k, n);
        // |k1|/|k2| is < sqrt(N), but can be negative.
        // If we do `k1 mod N`, we'll get big scalar (`> sqrt(N)`): so, we do cheaper negation instead.
        let k1 = k - c1 * a1 - c2 * a2;
        let k2 = -c1 * b1 - c2 * b2;
        const k1neg = k1 < _0n;
        const k2neg = k2 < _0n;
        if (k1neg)
            k1 = -k1;
        if (k2neg)
            k2 = -k2;
        // Double check that resulting scalar less than half bits of N: otherwise wNAF will fail.
        // This should only happen on wrong basises. Also, math inside is too complex and I don't trust it.
        const MAX_NUM = bitMask(Math.ceil(bitLen(n) / 2)) + _1n; // Half bits of N
        if (k1 < _0n || k1 >= MAX_NUM || k2 < _0n || k2 >= MAX_NUM) {
            throw new Error('splitScalar (endomorphism): failed, k=' + k);
        }
        return { k1neg, k1, k2neg, k2 };
    }
    function validateSigFormat(format) {
        if (!['compact', 'recovered', 'der'].includes(format))
            throw new Error('Signature format must be "compact", "recovered", or "der"');
        return format;
    }
    function validateSigOpts(opts, def) {
        const optsn = {};
        for (let optName of Object.keys(def)) {
            // @ts-ignore
            optsn[optName] = opts[optName] === undefined ? def[optName] : opts[optName];
        }
        _abool2(optsn.lowS, 'lowS');
        _abool2(optsn.prehash, 'prehash');
        if (optsn.format !== undefined)
            validateSigFormat(optsn.format);
        return optsn;
    }
    class DERErr extends Error {
        constructor(m = '') {
            super(m);
        }
    }
    /**
     * ASN.1 DER encoding utilities. ASN is very complex & fragile. Format:
     *
     *     [0x30 (SEQUENCE), bytelength, 0x02 (INTEGER), intLength, R, 0x02 (INTEGER), intLength, S]
     *
     * Docs: https://letsencrypt.org/docs/a-warm-welcome-to-asn1-and-der/, https://luca.ntop.org/Teaching/Appunti/asn1.html
     */
    const DER = {
        // asn.1 DER encoding utils
        Err: DERErr,
        // Basic building block is TLV (Tag-Length-Value)
        _tlv: {
            encode: (tag, data) => {
                const { Err: E } = DER;
                if (tag < 0 || tag > 256)
                    throw new E('tlv.encode: wrong tag');
                if (data.length & 1)
                    throw new E('tlv.encode: unpadded data');
                const dataLen = data.length / 2;
                const len = numberToHexUnpadded(dataLen);
                if ((len.length / 2) & 128)
                    throw new E('tlv.encode: long form length too big');
                // length of length with long form flag
                const lenLen = dataLen > 127 ? numberToHexUnpadded((len.length / 2) | 128) : '';
                const t = numberToHexUnpadded(tag);
                return t + lenLen + len + data;
            },
            // v - value, l - left bytes (unparsed)
            decode(tag, data) {
                const { Err: E } = DER;
                let pos = 0;
                if (tag < 0 || tag > 256)
                    throw new E('tlv.encode: wrong tag');
                if (data.length < 2 || data[pos++] !== tag)
                    throw new E('tlv.decode: wrong tlv');
                const first = data[pos++];
                const isLong = !!(first & 128); // First bit of first length byte is flag for short/long form
                let length = 0;
                if (!isLong)
                    length = first;
                else {
                    // Long form: [longFlag(1bit), lengthLength(7bit), length (BE)]
                    const lenLen = first & 127;
                    if (!lenLen)
                        throw new E('tlv.decode(long): indefinite length not supported');
                    if (lenLen > 4)
                        throw new E('tlv.decode(long): byte length is too big'); // this will overflow u32 in js
                    const lengthBytes = data.subarray(pos, pos + lenLen);
                    if (lengthBytes.length !== lenLen)
                        throw new E('tlv.decode: length bytes not complete');
                    if (lengthBytes[0] === 0)
                        throw new E('tlv.decode(long): zero leftmost byte');
                    for (const b of lengthBytes)
                        length = (length << 8) | b;
                    pos += lenLen;
                    if (length < 128)
                        throw new E('tlv.decode(long): not minimal encoding');
                }
                const v = data.subarray(pos, pos + length);
                if (v.length !== length)
                    throw new E('tlv.decode: wrong value length');
                return { v, l: data.subarray(pos + length) };
            },
        },
        // https://crypto.stackexchange.com/a/57734 Leftmost bit of first byte is 'negative' flag,
        // since we always use positive integers here. It must always be empty:
        // - add zero byte if exists
        // - if next byte doesn't have a flag, leading zero is not allowed (minimal encoding)
        _int: {
            encode(num) {
                const { Err: E } = DER;
                if (num < _0n)
                    throw new E('integer: negative integers are not allowed');
                let hex = numberToHexUnpadded(num);
                // Pad with zero byte if negative flag is present
                if (Number.parseInt(hex[0], 16) & 0b1000)
                    hex = '00' + hex;
                if (hex.length & 1)
                    throw new E('unexpected DER parsing assertion: unpadded hex');
                return hex;
            },
            decode(data) {
                const { Err: E } = DER;
                if (data[0] & 128)
                    throw new E('invalid signature integer: negative');
                if (data[0] === 0x00 && !(data[1] & 128))
                    throw new E('invalid signature integer: unnecessary leading zero');
                return bytesToNumberBE(data);
            },
        },
        toSig(hex) {
            // parse DER signature
            const { Err: E, _int: int, _tlv: tlv } = DER;
            const data = ensureBytes('signature', hex);
            const { v: seqBytes, l: seqLeftBytes } = tlv.decode(0x30, data);
            if (seqLeftBytes.length)
                throw new E('invalid signature: left bytes after parsing');
            const { v: rBytes, l: rLeftBytes } = tlv.decode(0x02, seqBytes);
            const { v: sBytes, l: sLeftBytes } = tlv.decode(0x02, rLeftBytes);
            if (sLeftBytes.length)
                throw new E('invalid signature: left bytes after parsing');
            return { r: int.decode(rBytes), s: int.decode(sBytes) };
        },
        hexFromSig(sig) {
            const { _tlv: tlv, _int: int } = DER;
            const rs = tlv.encode(0x02, int.encode(sig.r));
            const ss = tlv.encode(0x02, int.encode(sig.s));
            const seq = rs + ss;
            return tlv.encode(0x30, seq);
        },
    };
    // Be friendly to bad ECMAScript parsers by not using bigint literals
    // prettier-ignore
    const _0n = BigInt(0), _1n = BigInt(1), _2n$1 = BigInt(2), _3n = BigInt(3), _4n = BigInt(4);
    function _normFnElement(Fn, key) {
        const { BYTES: expected } = Fn;
        let num;
        if (typeof key === 'bigint') {
            num = key;
        }
        else {
            let bytes = ensureBytes('private key', key);
            try {
                num = Fn.fromBytes(bytes);
            }
            catch (error) {
                throw new Error(`invalid private key: expected ui8a of size ${expected}, got ${typeof key}`);
            }
        }
        if (!Fn.isValidNot0(num))
            throw new Error('invalid private key: out of range [1..N-1]');
        return num;
    }
    /**
     * Creates weierstrass Point constructor, based on specified curve options.
     *
     * @example
    ```js
    const opts = {
      p: BigInt('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff'),
      n: BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551'),
      h: BigInt(1),
      a: BigInt('0xffffffff00000001000000000000000000000000fffffffffffffffffffffffc'),
      b: BigInt('0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b'),
      Gx: BigInt('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'),
      Gy: BigInt('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5'),
    };
    const p256_Point = weierstrass(opts);
    ```
     */
    function weierstrassN(params, extraOpts = {}) {
        const validated = _createCurveFields('weierstrass', params, extraOpts);
        const { Fp, Fn } = validated;
        let CURVE = validated.CURVE;
        const { h: cofactor, n: CURVE_ORDER } = CURVE;
        _validateObject(extraOpts, {}, {
            allowInfinityPoint: 'boolean',
            clearCofactor: 'function',
            isTorsionFree: 'function',
            fromBytes: 'function',
            toBytes: 'function',
            endo: 'object',
            wrapPrivateKey: 'boolean',
        });
        const { endo } = extraOpts;
        if (endo) {
            // validateObject(endo, { beta: 'bigint', splitScalar: 'function' });
            if (!Fp.is0(CURVE.a) || typeof endo.beta !== 'bigint' || !Array.isArray(endo.basises)) {
                throw new Error('invalid endo: expected "beta": bigint and "basises": array');
            }
        }
        const lengths = getWLengths(Fp, Fn);
        function assertCompressionIsSupported() {
            if (!Fp.isOdd)
                throw new Error('compression is not supported: Field does not have .isOdd()');
        }
        // Implements IEEE P1363 point encoding
        function pointToBytes(_c, point, isCompressed) {
            const { x, y } = point.toAffine();
            const bx = Fp.toBytes(x);
            _abool2(isCompressed, 'isCompressed');
            if (isCompressed) {
                assertCompressionIsSupported();
                const hasEvenY = !Fp.isOdd(y);
                return concatBytes$1(pprefix(hasEvenY), bx);
            }
            else {
                return concatBytes$1(Uint8Array.of(0x04), bx, Fp.toBytes(y));
            }
        }
        function pointFromBytes(bytes) {
            _abytes2(bytes, undefined, 'Point');
            const { publicKey: comp, publicKeyUncompressed: uncomp } = lengths; // e.g. for 32-byte: 33, 65
            const length = bytes.length;
            const head = bytes[0];
            const tail = bytes.subarray(1);
            // No actual validation is done here: use .assertValidity()
            if (length === comp && (head === 0x02 || head === 0x03)) {
                const x = Fp.fromBytes(tail);
                if (!Fp.isValid(x))
                    throw new Error('bad point: is not on curve, wrong x');
                const y2 = weierstrassEquation(x); // y² = x³ + ax + b
                let y;
                try {
                    y = Fp.sqrt(y2); // y = y² ^ (p+1)/4
                }
                catch (sqrtError) {
                    const err = sqrtError instanceof Error ? ': ' + sqrtError.message : '';
                    throw new Error('bad point: is not on curve, sqrt error' + err);
                }
                assertCompressionIsSupported();
                const isYOdd = Fp.isOdd(y); // (y & _1n) === _1n;
                const isHeadOdd = (head & 1) === 1; // ECDSA-specific
                if (isHeadOdd !== isYOdd)
                    y = Fp.neg(y);
                return { x, y };
            }
            else if (length === uncomp && head === 0x04) {
                // TODO: more checks
                const L = Fp.BYTES;
                const x = Fp.fromBytes(tail.subarray(0, L));
                const y = Fp.fromBytes(tail.subarray(L, L * 2));
                if (!isValidXY(x, y))
                    throw new Error('bad point: is not on curve');
                return { x, y };
            }
            else {
                throw new Error(`bad point: got length ${length}, expected compressed=${comp} or uncompressed=${uncomp}`);
            }
        }
        const encodePoint = extraOpts.toBytes || pointToBytes;
        const decodePoint = extraOpts.fromBytes || pointFromBytes;
        function weierstrassEquation(x) {
            const x2 = Fp.sqr(x); // x * x
            const x3 = Fp.mul(x2, x); // x² * x
            return Fp.add(Fp.add(x3, Fp.mul(x, CURVE.a)), CURVE.b); // x³ + a * x + b
        }
        // TODO: move top-level
        /** Checks whether equation holds for given x, y: y² == x³ + ax + b */
        function isValidXY(x, y) {
            const left = Fp.sqr(y); // y²
            const right = weierstrassEquation(x); // x³ + ax + b
            return Fp.eql(left, right);
        }
        // Validate whether the passed curve params are valid.
        // Test 1: equation y² = x³ + ax + b should work for generator point.
        if (!isValidXY(CURVE.Gx, CURVE.Gy))
            throw new Error('bad curve params: generator point');
        // Test 2: discriminant Δ part should be non-zero: 4a³ + 27b² != 0.
        // Guarantees curve is genus-1, smooth (non-singular).
        const _4a3 = Fp.mul(Fp.pow(CURVE.a, _3n), _4n);
        const _27b2 = Fp.mul(Fp.sqr(CURVE.b), BigInt(27));
        if (Fp.is0(Fp.add(_4a3, _27b2)))
            throw new Error('bad curve params: a or b');
        /** Asserts coordinate is valid: 0 <= n < Fp.ORDER. */
        function acoord(title, n, banZero = false) {
            if (!Fp.isValid(n) || (banZero && Fp.is0(n)))
                throw new Error(`bad point coordinate ${title}`);
            return n;
        }
        function aprjpoint(other) {
            if (!(other instanceof Point))
                throw new Error('ProjectivePoint expected');
        }
        function splitEndoScalarN(k) {
            if (!endo || !endo.basises)
                throw new Error('no endo');
            return _splitEndoScalar(k, endo.basises, Fn.ORDER);
        }
        // Memoized toAffine / validity check. They are heavy. Points are immutable.
        // Converts Projective point to affine (x, y) coordinates.
        // Can accept precomputed Z^-1 - for example, from invertBatch.
        // (X, Y, Z) ∋ (x=X/Z, y=Y/Z)
        const toAffineMemo = memoized((p, iz) => {
            const { X, Y, Z } = p;
            // Fast-path for normalized points
            if (Fp.eql(Z, Fp.ONE))
                return { x: X, y: Y };
            const is0 = p.is0();
            // If invZ was 0, we return zero point. However we still want to execute
            // all operations, so we replace invZ with a random number, 1.
            if (iz == null)
                iz = is0 ? Fp.ONE : Fp.inv(Z);
            const x = Fp.mul(X, iz);
            const y = Fp.mul(Y, iz);
            const zz = Fp.mul(Z, iz);
            if (is0)
                return { x: Fp.ZERO, y: Fp.ZERO };
            if (!Fp.eql(zz, Fp.ONE))
                throw new Error('invZ was invalid');
            return { x, y };
        });
        // NOTE: on exception this will crash 'cached' and no value will be set.
        // Otherwise true will be return
        const assertValidMemo = memoized((p) => {
            if (p.is0()) {
                // (0, 1, 0) aka ZERO is invalid in most contexts.
                // In BLS, ZERO can be serialized, so we allow it.
                // (0, 0, 0) is invalid representation of ZERO.
                if (extraOpts.allowInfinityPoint && !Fp.is0(p.Y))
                    return;
                throw new Error('bad point: ZERO');
            }
            // Some 3rd-party test vectors require different wording between here & `fromCompressedHex`
            const { x, y } = p.toAffine();
            if (!Fp.isValid(x) || !Fp.isValid(y))
                throw new Error('bad point: x or y not field elements');
            if (!isValidXY(x, y))
                throw new Error('bad point: equation left != right');
            if (!p.isTorsionFree())
                throw new Error('bad point: not in prime-order subgroup');
            return true;
        });
        function finishEndo(endoBeta, k1p, k2p, k1neg, k2neg) {
            k2p = new Point(Fp.mul(k2p.X, endoBeta), k2p.Y, k2p.Z);
            k1p = negateCt(k1neg, k1p);
            k2p = negateCt(k2neg, k2p);
            return k1p.add(k2p);
        }
        /**
         * Projective Point works in 3d / projective (homogeneous) coordinates:(X, Y, Z) ∋ (x=X/Z, y=Y/Z).
         * Default Point works in 2d / affine coordinates: (x, y).
         * We're doing calculations in projective, because its operations don't require costly inversion.
         */
        class Point {
            /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
            constructor(X, Y, Z) {
                this.X = acoord('x', X);
                this.Y = acoord('y', Y, true);
                this.Z = acoord('z', Z);
                Object.freeze(this);
            }
            static CURVE() {
                return CURVE;
            }
            /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
            static fromAffine(p) {
                const { x, y } = p || {};
                if (!p || !Fp.isValid(x) || !Fp.isValid(y))
                    throw new Error('invalid affine point');
                if (p instanceof Point)
                    throw new Error('projective point not allowed');
                // (0, 0) would've produced (0, 0, 1) - instead, we need (0, 1, 0)
                if (Fp.is0(x) && Fp.is0(y))
                    return Point.ZERO;
                return new Point(x, y, Fp.ONE);
            }
            static fromBytes(bytes) {
                const P = Point.fromAffine(decodePoint(_abytes2(bytes, undefined, 'point')));
                P.assertValidity();
                return P;
            }
            static fromHex(hex) {
                return Point.fromBytes(ensureBytes('pointHex', hex));
            }
            get x() {
                return this.toAffine().x;
            }
            get y() {
                return this.toAffine().y;
            }
            /**
             *
             * @param windowSize
             * @param isLazy true will defer table computation until the first multiplication
             * @returns
             */
            precompute(windowSize = 8, isLazy = true) {
                wnaf.createCache(this, windowSize);
                if (!isLazy)
                    this.multiply(_3n); // random number
                return this;
            }
            // TODO: return `this`
            /** A point on curve is valid if it conforms to equation. */
            assertValidity() {
                assertValidMemo(this);
            }
            hasEvenY() {
                const { y } = this.toAffine();
                if (!Fp.isOdd)
                    throw new Error("Field doesn't support isOdd");
                return !Fp.isOdd(y);
            }
            /** Compare one point to another. */
            equals(other) {
                aprjpoint(other);
                const { X: X1, Y: Y1, Z: Z1 } = this;
                const { X: X2, Y: Y2, Z: Z2 } = other;
                const U1 = Fp.eql(Fp.mul(X1, Z2), Fp.mul(X2, Z1));
                const U2 = Fp.eql(Fp.mul(Y1, Z2), Fp.mul(Y2, Z1));
                return U1 && U2;
            }
            /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
            negate() {
                return new Point(this.X, Fp.neg(this.Y), this.Z);
            }
            // Renes-Costello-Batina exception-free doubling formula.
            // There is 30% faster Jacobian formula, but it is not complete.
            // https://eprint.iacr.org/2015/1060, algorithm 3
            // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
            double() {
                const { a, b } = CURVE;
                const b3 = Fp.mul(b, _3n);
                const { X: X1, Y: Y1, Z: Z1 } = this;
                let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO; // prettier-ignore
                let t0 = Fp.mul(X1, X1); // step 1
                let t1 = Fp.mul(Y1, Y1);
                let t2 = Fp.mul(Z1, Z1);
                let t3 = Fp.mul(X1, Y1);
                t3 = Fp.add(t3, t3); // step 5
                Z3 = Fp.mul(X1, Z1);
                Z3 = Fp.add(Z3, Z3);
                X3 = Fp.mul(a, Z3);
                Y3 = Fp.mul(b3, t2);
                Y3 = Fp.add(X3, Y3); // step 10
                X3 = Fp.sub(t1, Y3);
                Y3 = Fp.add(t1, Y3);
                Y3 = Fp.mul(X3, Y3);
                X3 = Fp.mul(t3, X3);
                Z3 = Fp.mul(b3, Z3); // step 15
                t2 = Fp.mul(a, t2);
                t3 = Fp.sub(t0, t2);
                t3 = Fp.mul(a, t3);
                t3 = Fp.add(t3, Z3);
                Z3 = Fp.add(t0, t0); // step 20
                t0 = Fp.add(Z3, t0);
                t0 = Fp.add(t0, t2);
                t0 = Fp.mul(t0, t3);
                Y3 = Fp.add(Y3, t0);
                t2 = Fp.mul(Y1, Z1); // step 25
                t2 = Fp.add(t2, t2);
                t0 = Fp.mul(t2, t3);
                X3 = Fp.sub(X3, t0);
                Z3 = Fp.mul(t2, t1);
                Z3 = Fp.add(Z3, Z3); // step 30
                Z3 = Fp.add(Z3, Z3);
                return new Point(X3, Y3, Z3);
            }
            // Renes-Costello-Batina exception-free addition formula.
            // There is 30% faster Jacobian formula, but it is not complete.
            // https://eprint.iacr.org/2015/1060, algorithm 1
            // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
            add(other) {
                aprjpoint(other);
                const { X: X1, Y: Y1, Z: Z1 } = this;
                const { X: X2, Y: Y2, Z: Z2 } = other;
                let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO; // prettier-ignore
                const a = CURVE.a;
                const b3 = Fp.mul(CURVE.b, _3n);
                let t0 = Fp.mul(X1, X2); // step 1
                let t1 = Fp.mul(Y1, Y2);
                let t2 = Fp.mul(Z1, Z2);
                let t3 = Fp.add(X1, Y1);
                let t4 = Fp.add(X2, Y2); // step 5
                t3 = Fp.mul(t3, t4);
                t4 = Fp.add(t0, t1);
                t3 = Fp.sub(t3, t4);
                t4 = Fp.add(X1, Z1);
                let t5 = Fp.add(X2, Z2); // step 10
                t4 = Fp.mul(t4, t5);
                t5 = Fp.add(t0, t2);
                t4 = Fp.sub(t4, t5);
                t5 = Fp.add(Y1, Z1);
                X3 = Fp.add(Y2, Z2); // step 15
                t5 = Fp.mul(t5, X3);
                X3 = Fp.add(t1, t2);
                t5 = Fp.sub(t5, X3);
                Z3 = Fp.mul(a, t4);
                X3 = Fp.mul(b3, t2); // step 20
                Z3 = Fp.add(X3, Z3);
                X3 = Fp.sub(t1, Z3);
                Z3 = Fp.add(t1, Z3);
                Y3 = Fp.mul(X3, Z3);
                t1 = Fp.add(t0, t0); // step 25
                t1 = Fp.add(t1, t0);
                t2 = Fp.mul(a, t2);
                t4 = Fp.mul(b3, t4);
                t1 = Fp.add(t1, t2);
                t2 = Fp.sub(t0, t2); // step 30
                t2 = Fp.mul(a, t2);
                t4 = Fp.add(t4, t2);
                t0 = Fp.mul(t1, t4);
                Y3 = Fp.add(Y3, t0);
                t0 = Fp.mul(t5, t4); // step 35
                X3 = Fp.mul(t3, X3);
                X3 = Fp.sub(X3, t0);
                t0 = Fp.mul(t3, t1);
                Z3 = Fp.mul(t5, Z3);
                Z3 = Fp.add(Z3, t0); // step 40
                return new Point(X3, Y3, Z3);
            }
            subtract(other) {
                return this.add(other.negate());
            }
            is0() {
                return this.equals(Point.ZERO);
            }
            /**
             * Constant time multiplication.
             * Uses wNAF method. Windowed method may be 10% faster,
             * but takes 2x longer to generate and consumes 2x memory.
             * Uses precomputes when available.
             * Uses endomorphism for Koblitz curves.
             * @param scalar by which the point would be multiplied
             * @returns New point
             */
            multiply(scalar) {
                const { endo } = extraOpts;
                if (!Fn.isValidNot0(scalar))
                    throw new Error('invalid scalar: out of range'); // 0 is invalid
                let point, fake; // Fake point is used to const-time mult
                const mul = (n) => wnaf.cached(this, n, (p) => normalizeZ(Point, p));
                /** See docs for {@link EndomorphismOpts} */
                if (endo) {
                    const { k1neg, k1, k2neg, k2 } = splitEndoScalarN(scalar);
                    const { p: k1p, f: k1f } = mul(k1);
                    const { p: k2p, f: k2f } = mul(k2);
                    fake = k1f.add(k2f);
                    point = finishEndo(endo.beta, k1p, k2p, k1neg, k2neg);
                }
                else {
                    const { p, f } = mul(scalar);
                    point = p;
                    fake = f;
                }
                // Normalize `z` for both points, but return only real one
                return normalizeZ(Point, [point, fake])[0];
            }
            /**
             * Non-constant-time multiplication. Uses double-and-add algorithm.
             * It's faster, but should only be used when you don't care about
             * an exposed secret key e.g. sig verification, which works over *public* keys.
             */
            multiplyUnsafe(sc) {
                const { endo } = extraOpts;
                const p = this;
                if (!Fn.isValid(sc))
                    throw new Error('invalid scalar: out of range'); // 0 is valid
                if (sc === _0n || p.is0())
                    return Point.ZERO;
                if (sc === _1n)
                    return p; // fast-path
                if (wnaf.hasCache(this))
                    return this.multiply(sc);
                if (endo) {
                    const { k1neg, k1, k2neg, k2 } = splitEndoScalarN(sc);
                    const { p1, p2 } = mulEndoUnsafe(Point, p, k1, k2); // 30% faster vs wnaf.unsafe
                    return finishEndo(endo.beta, p1, p2, k1neg, k2neg);
                }
                else {
                    return wnaf.unsafe(p, sc);
                }
            }
            multiplyAndAddUnsafe(Q, a, b) {
                const sum = this.multiplyUnsafe(a).add(Q.multiplyUnsafe(b));
                return sum.is0() ? undefined : sum;
            }
            /**
             * Converts Projective point to affine (x, y) coordinates.
             * @param invertedZ Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
             */
            toAffine(invertedZ) {
                return toAffineMemo(this, invertedZ);
            }
            /**
             * Checks whether Point is free of torsion elements (is in prime subgroup).
             * Always torsion-free for cofactor=1 curves.
             */
            isTorsionFree() {
                const { isTorsionFree } = extraOpts;
                if (cofactor === _1n)
                    return true;
                if (isTorsionFree)
                    return isTorsionFree(Point, this);
                return wnaf.unsafe(this, CURVE_ORDER).is0();
            }
            clearCofactor() {
                const { clearCofactor } = extraOpts;
                if (cofactor === _1n)
                    return this; // Fast-path
                if (clearCofactor)
                    return clearCofactor(Point, this);
                // BN254 G2's cofactor exceeds the scalar field order. Use the full cofactor.
                return cofactor < Fn.ORDER
                    ? this.multiplyUnsafe(cofactor)
                    : wnaf._unsafeLadder(this, cofactor);
            }
            isSmallOrder() {
                return this.clearCofactor().is0();
            }
            toBytes(isCompressed = true) {
                _abool2(isCompressed, 'isCompressed');
                this.assertValidity();
                return encodePoint(Point, this, isCompressed);
            }
            toHex(isCompressed = true) {
                return bytesToHex(this.toBytes(isCompressed));
            }
            toString() {
                return `<Point ${this.is0() ? 'ZERO' : this.toHex()}>`;
            }
            // TODO: remove
            get px() {
                return this.X;
            }
            get py() {
                return this.X;
            }
            get pz() {
                return this.Z;
            }
            toRawBytes(isCompressed = true) {
                return this.toBytes(isCompressed);
            }
            _setWindowSize(windowSize) {
                this.precompute(windowSize);
            }
            static normalizeZ(points) {
                return normalizeZ(Point, points);
            }
            static msm(points, scalars) {
                return pippenger(Point, Fn, points, scalars);
            }
            static fromPrivateKey(privateKey) {
                return Point.BASE.multiply(_normFnElement(Fn, privateKey));
            }
        }
        // base / generator point
        Point.BASE = new Point(CURVE.Gx, CURVE.Gy, Fp.ONE);
        // zero / infinity / identity point
        Point.ZERO = new Point(Fp.ZERO, Fp.ONE, Fp.ZERO); // 0, 1, 0
        // math field
        Point.Fp = Fp;
        // scalar field
        Point.Fn = Fn;
        const bits = Fn.BITS;
        const wnaf = new wNAF(Point, extraOpts.endo ? Math.ceil(bits / 2) : bits);
        Point.BASE.precompute(8); // Enable precomputes. Slows down first publicKey computation by 20ms.
        return Point;
    }
    // Points start with byte 0x02 when y is even; otherwise 0x03
    function pprefix(hasEvenY) {
        return Uint8Array.of(hasEvenY ? 0x02 : 0x03);
    }
    function getWLengths(Fp, Fn) {
        return {
            secretKey: Fn.BYTES,
            publicKey: 1 + Fp.BYTES,
            publicKeyUncompressed: 1 + 2 * Fp.BYTES,
            publicKeyHasPrefix: true,
            signature: 2 * Fn.BYTES,
        };
    }
    /**
     * Sometimes users only need getPublicKey, getSharedSecret, and secret key handling.
     * This helper ensures no signature functionality is present. Less code, smaller bundle size.
     */
    function ecdh(Point, ecdhOpts = {}) {
        const { Fn } = Point;
        const randomBytes_ = ecdhOpts.randomBytes || randomBytes;
        const lengths = Object.assign(getWLengths(Point.Fp, Fn), { seed: getMinHashLength(Fn.ORDER) });
        function isValidSecretKey(secretKey) {
            try {
                return !!_normFnElement(Fn, secretKey);
            }
            catch (error) {
                return false;
            }
        }
        function isValidPublicKey(publicKey, isCompressed) {
            const { publicKey: comp, publicKeyUncompressed } = lengths;
            try {
                const l = publicKey.length;
                if (isCompressed === true && l !== comp)
                    return false;
                if (isCompressed === false && l !== publicKeyUncompressed)
                    return false;
                return !!Point.fromBytes(publicKey);
            }
            catch (error) {
                return false;
            }
        }
        /**
         * Produces cryptographically secure secret key from random of size
         * (groupLen + ceil(groupLen / 2)) with modulo bias being negligible.
         */
        function randomSecretKey(seed = randomBytes_(lengths.seed)) {
            return mapHashToField(_abytes2(seed, lengths.seed, 'seed'), Fn.ORDER);
        }
        /**
         * Computes public key for a secret key. Checks for validity of the secret key.
         * @param isCompressed whether to return compact (default), or full key
         * @returns Public key, full when isCompressed=false; short when isCompressed=true
         */
        function getPublicKey(secretKey, isCompressed = true) {
            return Point.BASE.multiply(_normFnElement(Fn, secretKey)).toBytes(isCompressed);
        }
        function keygen(seed) {
            const secretKey = randomSecretKey(seed);
            return { secretKey, publicKey: getPublicKey(secretKey) };
        }
        /**
         * Quick and dirty check for item being public key. Does not validate hex, or being on-curve.
         */
        function isProbPub(item) {
            if (typeof item === 'bigint')
                return false;
            if (item instanceof Point)
                return true;
            const { secretKey, publicKey, publicKeyUncompressed } = lengths;
            if (Fn.allowedLengths || secretKey === publicKey)
                return undefined;
            const l = ensureBytes('key', item).length;
            return l === publicKey || l === publicKeyUncompressed;
        }
        /**
         * ECDH (Elliptic Curve Diffie Hellman).
         * Computes shared public key from secret key A and public key B.
         * Checks: 1) secret key validity 2) shared key is on-curve.
         * Does NOT hash the result.
         * @param isCompressed whether to return compact (default), or full key
         * @returns shared public key
         */
        function getSharedSecret(secretKeyA, publicKeyB, isCompressed = true) {
            if (isProbPub(secretKeyA) === true)
                throw new Error('first arg must be private key');
            if (isProbPub(publicKeyB) === false)
                throw new Error('second arg must be public key');
            const s = _normFnElement(Fn, secretKeyA);
            const b = Point.fromHex(publicKeyB); // checks for being on-curve
            return b.multiply(s).toBytes(isCompressed);
        }
        const utils = {
            isValidSecretKey,
            isValidPublicKey,
            randomSecretKey,
            // TODO: remove
            isValidPrivateKey: isValidSecretKey,
            randomPrivateKey: randomSecretKey,
            normPrivateKeyToScalar: (key) => _normFnElement(Fn, key),
            precompute(windowSize = 8, point = Point.BASE) {
                return point.precompute(windowSize, false);
            },
        };
        return Object.freeze({ getPublicKey, getSharedSecret, keygen, Point, utils, lengths });
    }
    /**
     * Creates ECDSA signing interface for given elliptic curve `Point` and `hash` function.
     * We need `hash` for 2 features:
     * 1. Message prehash-ing. NOT used if `sign` / `verify` are called with `prehash: false`
     * 2. k generation in `sign`, using HMAC-drbg(hash)
     *
     * ECDSAOpts are only rarely needed.
     *
     * @example
     * ```js
     * const p256_Point = weierstrass(...);
     * const p256_sha256 = ecdsa(p256_Point, sha256);
     * const p256_sha224 = ecdsa(p256_Point, sha224);
     * const p256_sha224_r = ecdsa(p256_Point, sha224, { randomBytes: (length) => { ... } });
     * ```
     */
    function ecdsa(Point, hash, ecdsaOpts = {}) {
        ahash(hash);
        _validateObject(ecdsaOpts, {}, {
            hmac: 'function',
            lowS: 'boolean',
            randomBytes: 'function',
            bits2int: 'function',
            bits2int_modN: 'function',
        });
        const randomBytes$1 = ecdsaOpts.randomBytes || randomBytes;
        const hmac$1 = ecdsaOpts.hmac ||
            ((key, ...msgs) => hmac(hash, key, concatBytes$1(...msgs)));
        const { Fp, Fn } = Point;
        const { ORDER: CURVE_ORDER, BITS: fnBits } = Fn;
        const { keygen, getPublicKey, getSharedSecret, utils, lengths } = ecdh(Point, ecdsaOpts);
        const defaultSigOpts = {
            prehash: false,
            lowS: typeof ecdsaOpts.lowS === 'boolean' ? ecdsaOpts.lowS : false,
            format: undefined, //'compact' as ECDSASigFormat,
            extraEntropy: false,
        };
        const defaultSigOpts_format = 'compact';
        function isBiggerThanHalfOrder(number) {
            const HALF = CURVE_ORDER >> _1n;
            return number > HALF;
        }
        function validateRS(title, num) {
            if (!Fn.isValidNot0(num))
                throw new Error(`invalid signature ${title}: out of range 1..Point.Fn.ORDER`);
            return num;
        }
        function validateSigLength(bytes, format) {
            validateSigFormat(format);
            const size = lengths.signature;
            const sizer = format === 'compact' ? size : format === 'recovered' ? size + 1 : undefined;
            return _abytes2(bytes, sizer, `${format} signature`);
        }
        /**
         * ECDSA signature with its (r, s) properties. Supports compact, recovered & DER representations.
         */
        class Signature {
            constructor(r, s, recovery) {
                this.r = validateRS('r', r); // r in [1..N-1];
                this.s = validateRS('s', s); // s in [1..N-1];
                if (recovery != null)
                    this.recovery = recovery;
                Object.freeze(this);
            }
            static fromBytes(bytes, format = defaultSigOpts_format) {
                validateSigLength(bytes, format);
                let recid;
                if (format === 'der') {
                    const { r, s } = DER.toSig(_abytes2(bytes));
                    return new Signature(r, s);
                }
                if (format === 'recovered') {
                    recid = bytes[0];
                    format = 'compact';
                    bytes = bytes.subarray(1);
                }
                const L = Fn.BYTES;
                const r = bytes.subarray(0, L);
                const s = bytes.subarray(L, L * 2);
                return new Signature(Fn.fromBytes(r), Fn.fromBytes(s), recid);
            }
            static fromHex(hex, format) {
                return this.fromBytes(hexToBytes(hex), format);
            }
            addRecoveryBit(recovery) {
                return new Signature(this.r, this.s, recovery);
            }
            recoverPublicKey(messageHash) {
                const FIELD_ORDER = Fp.ORDER;
                const { r, s, recovery: rec } = this;
                if (rec == null || ![0, 1, 2, 3].includes(rec))
                    throw new Error('recovery id invalid');
                // ECDSA recovery is hard for cofactor > 1 curves.
                // In sign, `r = q.x mod n`, and here we recover q.x from r.
                // While recovering q.x >= n, we need to add r+n for cofactor=1 curves.
                // However, for cofactor>1, r+n may not get q.x:
                // r+n*i would need to be done instead where i is unknown.
                // To easily get i, we either need to:
                // a. increase amount of valid recid values (4, 5...); OR
                // b. prohibit non-prime-order signatures (recid > 1).
                const hasCofactor = CURVE_ORDER * _2n$1 < FIELD_ORDER;
                if (hasCofactor && rec > 1)
                    throw new Error('recovery id is ambiguous for h>1 curve');
                const radj = rec === 2 || rec === 3 ? r + CURVE_ORDER : r;
                if (!Fp.isValid(radj))
                    throw new Error('recovery id 2 or 3 invalid');
                const x = Fp.toBytes(radj);
                const R = Point.fromBytes(concatBytes$1(pprefix((rec & 1) === 0), x));
                const ir = Fn.inv(radj); // r^-1
                const h = bits2int_modN(ensureBytes('msgHash', messageHash)); // Truncate hash
                const u1 = Fn.create(-h * ir); // -hr^-1
                const u2 = Fn.create(s * ir); // sr^-1
                // (sr^-1)R-(hr^-1)G = -(hr^-1)G + (sr^-1). unsafe is fine: there is no private data.
                const Q = Point.BASE.multiplyUnsafe(u1).add(R.multiplyUnsafe(u2));
                if (Q.is0())
                    throw new Error('point at infinify');
                Q.assertValidity();
                return Q;
            }
            // Signatures should be low-s, to prevent malleability.
            hasHighS() {
                return isBiggerThanHalfOrder(this.s);
            }
            toBytes(format = defaultSigOpts_format) {
                validateSigFormat(format);
                if (format === 'der')
                    return hexToBytes(DER.hexFromSig(this));
                const r = Fn.toBytes(this.r);
                const s = Fn.toBytes(this.s);
                if (format === 'recovered') {
                    if (this.recovery == null)
                        throw new Error('recovery bit must be present');
                    return concatBytes$1(Uint8Array.of(this.recovery), r, s);
                }
                return concatBytes$1(r, s);
            }
            toHex(format) {
                return bytesToHex(this.toBytes(format));
            }
            // TODO: remove
            assertValidity() { }
            static fromCompact(hex) {
                return Signature.fromBytes(ensureBytes('sig', hex), 'compact');
            }
            static fromDER(hex) {
                return Signature.fromBytes(ensureBytes('sig', hex), 'der');
            }
            normalizeS() {
                return this.hasHighS() ? new Signature(this.r, Fn.neg(this.s), this.recovery) : this;
            }
            toDERRawBytes() {
                return this.toBytes('der');
            }
            toDERHex() {
                return bytesToHex(this.toBytes('der'));
            }
            toCompactRawBytes() {
                return this.toBytes('compact');
            }
            toCompactHex() {
                return bytesToHex(this.toBytes('compact'));
            }
        }
        // RFC6979: ensure ECDSA msg is X bytes and < N. RFC suggests optional truncating via bits2octets.
        // FIPS 186-4 4.6 suggests the leftmost min(nBitLen, outLen) bits, which matches bits2int.
        // bits2int can produce res>N, we can do mod(res, N) since the bitLen is the same.
        // int2octets can't be used; pads small msgs with 0: unacceptatble for trunc as per RFC vectors
        const bits2int = ecdsaOpts.bits2int ||
            function bits2int_def(bytes) {
                // Our custom check "just in case", for protection against DoS
                if (bytes.length > 8192)
                    throw new Error('input is too large');
                // For curves with nBitLength % 8 !== 0: bits2octets(bits2octets(m)) !== bits2octets(m)
                // for some cases, since bytes.length * 8 is not actual bitLength.
                const num = bytesToNumberBE(bytes); // check for == u8 done here
                const delta = bytes.length * 8 - fnBits; // truncate to nBitLength leftmost bits
                return delta > 0 ? num >> BigInt(delta) : num;
            };
        const bits2int_modN = ecdsaOpts.bits2int_modN ||
            function bits2int_modN_def(bytes) {
                return Fn.create(bits2int(bytes)); // can't use bytesToNumberBE here
            };
        // Pads output with zero as per spec
        const ORDER_MASK = bitMask(fnBits);
        /** Converts to bytes. Checks if num in `[0..ORDER_MASK-1]` e.g.: `[0..2^256-1]`. */
        function int2octets(num) {
            // IMPORTANT: the check ensures working for case `Fn.BYTES != Fn.BITS * 8`
            aInRange('num < 2^' + fnBits, num, _0n, ORDER_MASK);
            return Fn.toBytes(num);
        }
        function validateMsgAndHash(message, prehash) {
            _abytes2(message, undefined, 'message');
            return prehash ? _abytes2(hash(message), undefined, 'prehashed message') : message;
        }
        /**
         * Steps A, D of RFC6979 3.2.
         * Creates RFC6979 seed; converts msg/privKey to numbers.
         * Used only in sign, not in verify.
         *
         * Warning: we cannot assume here that message has same amount of bytes as curve order,
         * this will be invalid at least for P521. Also it can be bigger for P224 + SHA256.
         */
        function prepSig(message, privateKey, opts) {
            if (['recovered', 'canonical'].some((k) => k in opts))
                throw new Error('sign() legacy options not supported');
            const { lowS, prehash, extraEntropy } = validateSigOpts(opts, defaultSigOpts);
            message = validateMsgAndHash(message, prehash); // RFC6979 3.2 A: h1 = H(m)
            // We can't later call bits2octets, since nested bits2int is broken for curves
            // with fnBits % 8 !== 0. Because of that, we unwrap it here as int2octets call.
            // const bits2octets = (bits) => int2octets(bits2int_modN(bits))
            const h1int = bits2int_modN(message);
            const d = _normFnElement(Fn, privateKey); // validate secret key, convert to bigint
            const seedArgs = [int2octets(d), int2octets(h1int)];
            // extraEntropy. RFC6979 3.6: additional k' (optional).
            if (extraEntropy != null && extraEntropy !== false) {
                // K = HMAC_K(V || 0x00 || int2octets(x) || bits2octets(h1) || k')
                // gen random bytes OR pass as-is
                const e = extraEntropy === true ? randomBytes$1(lengths.secretKey) : extraEntropy;
                seedArgs.push(ensureBytes('extraEntropy', e)); // check for being bytes
            }
            const seed = concatBytes$1(...seedArgs); // Step D of RFC6979 3.2
            const m = h1int; // NOTE: no need to call bits2int second time here, it is inside truncateHash!
            // Converts signature params into point w r/s, checks result for validity.
            // To transform k => Signature:
            // q = k⋅G
            // r = q.x mod n
            // s = k^-1(m + rd) mod n
            // Can use scalar blinding b^-1(bm + bdr) where b ∈ [1,q−1] according to
            // https://tches.iacr.org/index.php/TCHES/article/view/7337/6509. We've decided against it:
            // a) dependency on CSPRNG b) 15% slowdown c) doesn't really help since bigints are not CT
            function k2sig(kBytes) {
                // RFC 6979 Section 3.2, step 3: k = bits2int(T)
                // Important: all mod() calls here must be done over N
                const k = bits2int(kBytes); // mod n, not mod p
                if (!Fn.isValidNot0(k))
                    return; // Valid scalars (including k) must be in 1..N-1
                const ik = Fn.inv(k); // k^-1 mod n
                const q = Point.BASE.multiply(k).toAffine(); // q = k⋅G
                const r = Fn.create(q.x); // r = q.x mod n
                if (r === _0n)
                    return;
                const s = Fn.create(ik * Fn.create(m + r * d)); // Not using blinding here, see comment above
                if (s === _0n)
                    return;
                let recovery = (q.x === r ? 0 : 2) | Number(q.y & _1n); // recovery bit (2 or 3, when q.x > n)
                let normS = s;
                if (lowS && isBiggerThanHalfOrder(s)) {
                    normS = Fn.neg(s); // if lowS was passed, ensure s is always
                    recovery ^= 1; // // in the bottom half of N
                }
                return new Signature(r, normS, recovery); // use normS, not s
            }
            return { seed, k2sig };
        }
        /**
         * Signs message hash with a secret key.
         *
         * ```
         * sign(m, d) where
         *   k = rfc6979_hmac_drbg(m, d)
         *   (x, y) = G × k
         *   r = x mod n
         *   s = (m + dr) / k mod n
         * ```
         */
        function sign(message, secretKey, opts = {}) {
            message = ensureBytes('message', message);
            const { seed, k2sig } = prepSig(message, secretKey, opts); // Steps A, D of RFC6979 3.2.
            const drbg = createHmacDrbg(hash.outputLen, Fn.BYTES, hmac$1);
            const sig = drbg(seed, k2sig); // Steps B, C, D, E, F, G
            return sig;
        }
        function tryParsingSig(sg) {
            // Try to deduce format
            let sig = undefined;
            const isHex = typeof sg === 'string' || isBytes$1(sg);
            const isObj = !isHex &&
                sg !== null &&
                typeof sg === 'object' &&
                typeof sg.r === 'bigint' &&
                typeof sg.s === 'bigint';
            if (!isHex && !isObj)
                throw new Error('invalid signature, expected Uint8Array, hex string or Signature instance');
            if (isObj) {
                sig = new Signature(sg.r, sg.s);
            }
            else if (isHex) {
                try {
                    sig = Signature.fromBytes(ensureBytes('sig', sg), 'der');
                }
                catch (derError) {
                    if (!(derError instanceof DER.Err))
                        throw derError;
                }
                if (!sig) {
                    try {
                        sig = Signature.fromBytes(ensureBytes('sig', sg), 'compact');
                    }
                    catch (error) {
                        return false;
                    }
                }
            }
            if (!sig)
                return false;
            return sig;
        }
        /**
         * Verifies a signature against message and public key.
         * Rejects lowS signatures by default: see {@link ECDSAVerifyOpts}.
         * Implements section 4.1.4 from https://www.secg.org/sec1-v2.pdf:
         *
         * ```
         * verify(r, s, h, P) where
         *   u1 = hs^-1 mod n
         *   u2 = rs^-1 mod n
         *   R = u1⋅G + u2⋅P
         *   mod(R.x, n) == r
         * ```
         */
        function verify(signature, message, publicKey, opts = {}) {
            const { lowS, prehash, format } = validateSigOpts(opts, defaultSigOpts);
            publicKey = ensureBytes('publicKey', publicKey);
            message = validateMsgAndHash(ensureBytes('message', message), prehash);
            if ('strict' in opts)
                throw new Error('options.strict was renamed to lowS');
            const sig = format === undefined
                ? tryParsingSig(signature)
                : Signature.fromBytes(ensureBytes('sig', signature), format);
            if (sig === false)
                return false;
            try {
                const P = Point.fromBytes(publicKey);
                if (lowS && sig.hasHighS())
                    return false;
                const { r, s } = sig;
                const h = bits2int_modN(message); // mod n, not mod p
                const is = Fn.inv(s); // s^-1 mod n
                const u1 = Fn.create(h * is); // u1 = hs^-1 mod n
                const u2 = Fn.create(r * is); // u2 = rs^-1 mod n
                const R = Point.BASE.multiplyUnsafe(u1).add(P.multiplyUnsafe(u2)); // u1⋅G + u2⋅P
                if (R.is0())
                    return false;
                const v = Fn.create(R.x); // v = r.x mod n
                return v === r;
            }
            catch (e) {
                return false;
            }
        }
        function recoverPublicKey(signature, message, opts = {}) {
            const { prehash } = validateSigOpts(opts, defaultSigOpts);
            message = validateMsgAndHash(message, prehash);
            return Signature.fromBytes(signature, 'recovered').recoverPublicKey(message).toBytes();
        }
        return Object.freeze({
            keygen,
            getPublicKey,
            getSharedSecret,
            utils,
            lengths,
            Point,
            sign,
            verify,
            recoverPublicKey,
            Signature,
            hash,
        });
    }
    function _weierstrass_legacy_opts_to_new(c) {
        const CURVE = {
            a: c.a,
            b: c.b,
            p: c.Fp.ORDER,
            n: c.n,
            h: c.h,
            Gx: c.Gx,
            Gy: c.Gy,
        };
        const Fp = c.Fp;
        let allowedLengths = c.allowedPrivateKeyLengths
            ? Array.from(new Set(c.allowedPrivateKeyLengths.map((l) => Math.ceil(l / 2))))
            : undefined;
        const Fn = Field(CURVE.n, {
            BITS: c.nBitLength,
            allowedLengths: allowedLengths,
            modFromBytes: c.wrapPrivateKey,
        });
        const curveOpts = {
            Fp,
            Fn,
            allowInfinityPoint: c.allowInfinityPoint,
            endo: c.endo,
            isTorsionFree: c.isTorsionFree,
            clearCofactor: c.clearCofactor,
            fromBytes: c.fromBytes,
            toBytes: c.toBytes,
        };
        return { CURVE, curveOpts };
    }
    function _ecdsa_legacy_opts_to_new(c) {
        const { CURVE, curveOpts } = _weierstrass_legacy_opts_to_new(c);
        const ecdsaOpts = {
            hmac: c.hmac,
            randomBytes: c.randomBytes,
            lowS: c.lowS,
            bits2int: c.bits2int,
            bits2int_modN: c.bits2int_modN,
        };
        return { CURVE, curveOpts, hash: c.hash, ecdsaOpts };
    }
    function _ecdsa_new_output_to_legacy(c, _ecdsa) {
        const Point = _ecdsa.Point;
        return Object.assign({}, _ecdsa, {
            ProjectivePoint: Point,
            CURVE: Object.assign({}, c, nLength(Point.Fn.ORDER, Point.Fn.BITS)),
        });
    }
    // _ecdsa_legacy
    function weierstrass(c) {
        const { CURVE, curveOpts, hash, ecdsaOpts } = _ecdsa_legacy_opts_to_new(c);
        const Point = weierstrassN(CURVE, curveOpts);
        const signs = ecdsa(Point, hash, ecdsaOpts);
        return _ecdsa_new_output_to_legacy(c, signs);
    }

    /**
     * Utilities for short weierstrass curves, combined with noble-hashes.
     * @module
     */
    /** @deprecated use new `weierstrass()` and `ecdsa()` methods */
    function createCurve(curveDef, defHash) {
        const create = (hash) => weierstrass({ ...curveDef, hash: hash });
        return { ...create(defHash), create };
    }

    /**
     * SECG secp256k1. See [pdf](https://www.secg.org/sec2-v2.pdf).
     *
     * Belongs to Koblitz curves: it has efficiently-computable GLV endomorphism ψ,
     * check out {@link EndomorphismOpts}. Seems to be rigid (not backdoored).
     * @module
     */
    // Seems like generator was produced from some seed:
    // `Point.BASE.multiply(Point.Fn.inv(2n, N)).toAffine().x`
    // // gives short x 0x3b78ce563f89a0ed9414f5aa28ad0d96d6795f9c63n
    const secp256k1_CURVE = {
        p: BigInt('0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f'),
        n: BigInt('0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141'),
        h: BigInt(1),
        a: BigInt(0),
        b: BigInt(7),
        Gx: BigInt('0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798'),
        Gy: BigInt('0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8'),
    };
    const secp256k1_ENDO = {
        beta: BigInt('0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee'),
        basises: [
            [BigInt('0x3086d221a7d46bcde86c90e49284eb15'), -BigInt('0xe4437ed6010e88286f547fa90abfe4c3')],
            [BigInt('0x114ca50f7a8e2f3f657c1108d9d44cfd8'), BigInt('0x3086d221a7d46bcde86c90e49284eb15')],
        ],
    };
    const _2n = /* @__PURE__ */ BigInt(2);
    /**
     * √n = n^((p+1)/4) for fields p = 3 mod 4. We unwrap the loop and multiply bit-by-bit.
     * (P+1n/4n).toString(2) would produce bits [223x 1, 0, 22x 1, 4x 0, 11, 00]
     */
    function sqrtMod(y) {
        const P = secp256k1_CURVE.p;
        // prettier-ignore
        const _3n = BigInt(3), _6n = BigInt(6), _11n = BigInt(11), _22n = BigInt(22);
        // prettier-ignore
        const _23n = BigInt(23), _44n = BigInt(44), _88n = BigInt(88);
        const b2 = (y * y * y) % P; // x^3, 11
        const b3 = (b2 * b2 * y) % P; // x^7
        const b6 = (pow2(b3, _3n, P) * b3) % P;
        const b9 = (pow2(b6, _3n, P) * b3) % P;
        const b11 = (pow2(b9, _2n, P) * b2) % P;
        const b22 = (pow2(b11, _11n, P) * b11) % P;
        const b44 = (pow2(b22, _22n, P) * b22) % P;
        const b88 = (pow2(b44, _44n, P) * b44) % P;
        const b176 = (pow2(b88, _88n, P) * b88) % P;
        const b220 = (pow2(b176, _44n, P) * b44) % P;
        const b223 = (pow2(b220, _3n, P) * b3) % P;
        const t1 = (pow2(b223, _23n, P) * b22) % P;
        const t2 = (pow2(t1, _6n, P) * b2) % P;
        const root = pow2(t2, _2n, P);
        if (!Fpk1.eql(Fpk1.sqr(root), y))
            throw new Error('Cannot find square root');
        return root;
    }
    const Fpk1 = Field(secp256k1_CURVE.p, { sqrt: sqrtMod });
    /**
     * secp256k1 curve, ECDSA and ECDH methods.
     *
     * Field: `2n**256n - 2n**32n - 2n**9n - 2n**8n - 2n**7n - 2n**6n - 2n**4n - 1n`
     *
     * @example
     * ```js
     * import { secp256k1 } from '@noble/curves/secp256k1';
     * const { secretKey, publicKey } = secp256k1.keygen();
     * const msg = new TextEncoder().encode('hello');
     * const sig = secp256k1.sign(msg, secretKey);
     * const isValid = secp256k1.verify(sig, msg, publicKey) === true;
     * ```
     */
    const secp256k1 = createCurve({ ...secp256k1_CURVE, Fp: Fpk1, lowS: true, endo: secp256k1_ENDO }, sha256$1);

    // SPDX-License-Identifier: MIT
    /** A point on the secp256k1 curve. */
    class Point {
        point;
        /**
         * @param point - The `@noble/curves` point.
         */
        constructor(point) {
            this.point = point;
        }
        /**
         * Creates a point from its bytes: 33 compressed, 65 uncompressed, or 64 without the prefix.
         *
         * @param point - The point bytes, or a hex string.
         * @returns The point.
         * @throws {Secp256k1Error} If the bytes are not a point on the curve.
         */
        static fromBytes(point) {
            let bytes = getBytes(point);
            if (bytes.length === 64)
                bytes = new Uint8Array([0x04, ...bytes]);
            try {
                return new Point(secp256k1.Point.fromHex(bytes));
            }
            catch {
                throw new Secp256k1Error('Invalid point bytes', { expected: [33, 64, 65], got: bytes.length });
            }
        }
        /**
         * Creates a point from its coordinates.
         *
         * @param x - The x coordinate.
         * @param y - The y coordinate.
         * @returns The point.
         * @throws {Secp256k1Error} If the coordinates are not on the curve.
         */
        static fromCoordinates(x, y) {
            try {
                const point = secp256k1.Point.fromAffine({ x, y });
                point.assertValidity();
                return new Point(point);
            }
            catch {
                throw new Secp256k1Error('Invalid point coordinates');
            }
        }
        /** The `@noble/curves` point. */
        underlyingObject() {
            return this.point;
        }
        /** The x coordinate. */
        x() {
            return this.point.toAffine().x;
        }
        /** The y coordinate. */
        y() {
            return this.point.toAffine().y;
        }
        /** The 64 bytes of the coordinates, x then y. */
        raw() {
            return this.rawDecoded();
        }
        /** The 33-byte compressed encoding. */
        rawEncoded() {
            return this.point.toRawBytes(true);
        }
        /** The 64 bytes of the coordinates, x then y. */
        rawDecoded() {
            return this.point.toRawBytes(false).slice(1);
        }
        /**
         * Adds a point.
         *
         * @param point - The point to add.
         * @returns The sum.
         */
        add(point) {
            return new Point(this.point.add(point.underlyingObject()));
        }
        /**
         * Multiplies by a scalar.
         *
         * @param scalar - The scalar.
         * @returns The product.
         */
        multiply(scalar) {
            return new Point(this.point.multiply(scalar));
        }
    }

    // SPDX-License-Identifier: MIT
    /** A secp256k1 public key. */
    class PublicKey {
        publicKey;
        /**
         * @param publicKey - The `@noble/curves` point of the key.
         */
        constructor(publicKey) {
            this.publicKey = publicKey;
        }
        /**
         * Creates a public key from its compressed (33) or uncompressed (65) bytes.
         *
         * @param publicKey - The public key bytes, or a hex string.
         * @returns The public key.
         * @throws {Secp256k1Error} If the bytes are not a valid public key.
         */
        static fromBytes(publicKey) {
            const bytes = getBytes(publicKey);
            if (![PublicKey.compressedLength(), PublicKey.uncompressedLength()].includes(bytes.length)) {
                throw new Secp256k1Error('Invalid public key length', {
                    expected: [PublicKey.compressedLength(), PublicKey.uncompressedLength()], got: bytes.length
                });
            }
            try {
                return new PublicKey(secp256k1.Point.fromHex(bytes));
            }
            catch {
                throw new Secp256k1Error('Invalid public key');
            }
        }
        /**
         * Creates a public key from a point.
         *
         * @param point - The point.
         * @returns The public key.
         */
        static fromPoint(point) {
            return new PublicKey(point.underlyingObject());
        }
        /** The length of a compressed public key, 33 bytes. */
        static compressedLength() {
            return 33;
        }
        /** The length of an uncompressed public key, 65 bytes. */
        static uncompressedLength() {
            return 65;
        }
        /** The `@noble/curves` point of the key. */
        underlyingObject() {
            return this.publicKey;
        }
        /**
         * The key bytes.
         *
         * @param publicKeyType - `'compressed'` or `'uncompressed'`. (default: `'compressed'`)
         * @returns The 33 or 65 bytes.
         */
        raw(publicKeyType = 'compressed') {
            return publicKeyType === 'uncompressed' ? this.rawUncompressed() : this.rawCompressed();
        }
        /** The 33-byte compressed key. */
        rawCompressed() {
            return this.publicKey.toRawBytes(true);
        }
        /** The 65-byte uncompressed key. */
        rawUncompressed() {
            return this.publicKey.toRawBytes(false);
        }
        /** The point of the key. */
        point() {
            return new Point(this.publicKey);
        }
    }

    // SPDX-License-Identifier: MIT
    /** A secp256k1 private key. */
    class PrivateKey {
        privateKey;
        /**
         * @param privateKey - The 32 bytes of the key.
         */
        constructor(privateKey) {
            this.privateKey = privateKey;
        }
        /**
         * Creates a private key from its 32 bytes.
         *
         * @param privateKey - The private key bytes, or a hex string.
         * @returns The private key.
         * @throws {Secp256k1Error} If the bytes are not a valid private key (0 < key < curve order).
         */
        static fromBytes(privateKey) {
            const bytes = getBytes(privateKey);
            if (bytes.length !== PrivateKey.keyLength()) {
                throw new Secp256k1Error('Invalid private key length', { expected: PrivateKey.keyLength(), got: bytes.length });
            }
            if (!secp256k1.utils.isValidPrivateKey(bytes)) {
                throw new Secp256k1Error('Invalid private key');
            }
            return new PrivateKey(bytes.slice());
        }
        /** The length of a private key, 32 bytes. */
        static keyLength() {
            return 32;
        }
        /** The 32 bytes of the key. */
        underlyingObject() {
            return this.privateKey;
        }
        /** The 32 bytes of the key. */
        raw() {
            return this.privateKey.slice();
        }
        /** The public key of this private key. */
        publicKey() {
            return new PublicKey(secp256k1.Point.fromPrivateKey(this.privateKey));
        }
    }

    // SPDX-License-Identifier: MIT
    /** The secp256k1 curve: its order and generator, and its point and key classes. */
    class Secp256k1 {
        /** The order of the curve's group. */
        static ORDER = secp256k1.CURVE.n;
        /** The generator point. */
        static GENERATOR = new Point(secp256k1.Point.BASE);
        /** The point class. */
        static POINT = Point;
        /** The public key class. */
        static PUBLIC_KEY = PublicKey;
        /** The private key class. */
        static PRIVATE_KEY = PrivateKey;
    }

    // SPDX-License-Identifier: MIT
    /** Pay-to-PubKey-Hash (P2PKH) addresses: Base58Check of the address prefix and the Hash160 of a public key. */
    class P2PKHAddress {
        /**
         * Encodes a public key into a P2PKH address.
         *
         * @param publicKey - The public key, as bytes, a hex string or a `PublicKey`.
         * @param options - The address prefix, public key type and alphabet.
         * @returns The address.
         */
        static encode(publicKey, options = {}) {
            const key = publicKey instanceof PublicKey ? publicKey : PublicKey.fromBytes(publicKey);
            const addressPrefix = integerToBytes(options.addressPrefix ?? Bitcoin.NETWORKS.mainnet.addressPrefix);
            return checkEncode(concatBytes(addressPrefix, hash160(key.raw(options.publicKeyType ?? 'compressed'))), options.alphabet ?? BITCOIN_ALPHABET);
        }
        /**
         * Decodes a P2PKH address into the Hash160 of its public key.
         *
         * @param address - The address.
         * @param options - The address prefix and alphabet.
         * @returns The public key hash, as a hex string.
         * @throws {BIP38Error} If the checksum, prefix or length is wrong.
         */
        static decode(address, options = {}) {
            const addressPrefix = integerToBytes(options.addressPrefix ?? Bitcoin.NETWORKS.mainnet.addressPrefix);
            let decoded;
            try {
                decoded = checkDecode(address, options.alphabet ?? BITCOIN_ALPHABET);
            }
            catch {
                throw new BIP38Error('Invalid P2PKH address checksum');
            }
            const prefix = decoded.slice(0, addressPrefix.length);
            if (!equalBytes(prefix, addressPrefix)) {
                throw new BIP38Error('Invalid P2PKH address prefix', { expected: bytesToString(addressPrefix), got: bytesToString(prefix) });
            }
            const publicKeyHash = decoded.slice(addressPrefix.length);
            if (publicKeyHash.length !== 20) {
                throw new BIP38Error('Invalid P2PKH address length', { expected: 20, got: publicKeyHash.length });
            }
            return bytesToString(publicKeyHash);
        }
    }

    // SPDX-License-Identifier: MIT
    /** The light scrypt cost BIP38 uses on the pass point. */
    const PASS_POINT_SCRYPT = { N: 1024, r: 1, p: 1 };
    function normalize(passphrase) {
        return new TextEncoder().encode(passphrase.normalize('NFC'));
    }
    function cost(options) {
        return {
            N: options?.N ?? SCRYPT_N, r: options?.r ?? SCRYPT_R, p: options?.p ?? SCRYPT_P, onProgress: options?.onProgress
        };
    }
    function runSync(step, options) {
        return step.finish(scrypt(step.password, step.salt, step.length, cost(options)));
    }
    async function runAsync(step, options) {
        return step.finish(await scryptAsync(step.password, step.salt, step.length, cost(options)));
    }
    function lotAndSequenceOf(lotAndSequence) {
        if (!lotAndSequence)
            return { lot: null, sequence: null };
        const value = Number(bytesToInteger(lotAndSequence));
        const sequence = value % 4096;
        return { lot: (value - sequence) / 4096, sequence };
    }
    function isValidScalar(value) {
        const integer = bytesToInteger(value);
        return integer > 0n && integer < NP;
    }
    function isHDWalletCryptocurrency(cryptocurrency) {
        return typeof cryptocurrency.NETWORKS?.getNetworks === 'function';
    }
    /**
     * BIP38: passphrase-protected private keys.
     *
     * Encrypts and decrypts Wallet Import Format (WIF) keys with a passphrase, and creates
     * EC-multiplied keys from an intermediate code, for any of the 150+ cryptocurrencies of
     * `@hdwallet/bip38/cryptocurrencies` (Bitcoin, Litecoin, Dogecoin, Bismuth, ...). The
     * cryptocurrency classes of `@hdwallet/core` that support BIP38 are accepted too.
     *
     * The passphrase step runs scrypt with N=16384, r=8, p=8 and takes about a second. The
     * methods that use it return a Promise and report progress; scrypt still runs on the
     * calling thread, so in a browser run them in a Web Worker to keep the page responsive.
     * The `*Sync` variants block until done.
     *
     * @example
     * const bip38 = new BIP38(Bitcoin, 'mainnet');
     * await bip38.encrypt('5KN7MzqK5wt2TP1fQCYyHBtDrXdJuXbUzm4A9rKAteGu3Qi5CVR', 'TestingOneTwoThree');
     * // '6PRVWUbkzzsbcVac2qwfssoUJAN1Xhrg6bNk8J7Nzm5H7kxEbn2Nh2ZoGg'
     */
    class BIP38 {
        cryptocurrency;
        networks;
        network;
        alphabet;
        prefixes;
        /**
         * @param cryptocurrency - A cryptocurrency class of `@hdwallet/bip38/cryptocurrencies`, e.g. `Bitcoin`,
         *   or of `@hdwallet/core/cryptocurrencies` that supports BIP38.
         * @param network - The network name. (default: `'mainnet'`)
         * @throws {CryptocurrencyError} If it is not a cryptocurrency class with networks, or does not support BIP38.
         * @throws {NetworkError} If the network is not one of the cryptocurrency's networks.
         */
        constructor(cryptocurrency, network = 'mainnet') {
            if (typeof cryptocurrency !== 'function' || typeof cryptocurrency.NETWORKS !== 'object' || cryptocurrency.NETWORKS === null) {
                throw new CryptocurrencyError('Invalid cryptocurrency sub-class', {
                    expected: 'a cryptocurrency class of @hdwallet/bip38 or @hdwallet/core, e.g. Bitcoin', got: typeof cryptocurrency
                });
            }
            this.cryptocurrency = cryptocurrency;
            if (isHDWalletCryptocurrency(cryptocurrency)) {
                if (!cryptocurrency.SUPPORT_BIP38) {
                    throw new CryptocurrencyError(`${cryptocurrency.NAME} does not support BIP38`, {
                        detail: 'BIP38 needs a secp256k1 cryptocurrency with a Wallet Import Format (WIF)'
                    });
                }
                this.prefixes = {};
                for (const name of cryptocurrency.NETWORKS.getNetworks()) {
                    const { WIF_PREFIX, PUBLIC_KEY_ADDRESS_PREFIX } = cryptocurrency.NETWORKS.getNetwork(name);
                    if (WIF_PREFIX === undefined || PUBLIC_KEY_ADDRESS_PREFIX === undefined)
                        continue;
                    this.prefixes[name] = { wifPrefix: WIF_PREFIX, addressPrefix: PUBLIC_KEY_ADDRESS_PREFIX };
                }
                this.alphabet = cryptocurrency.PARAMS?.ALPHABET ?? BITCOIN_ALPHABET;
            }
            else {
                this.prefixes = cryptocurrency.NETWORKS;
                this.alphabet = cryptocurrency.ALPHABET ?? BITCOIN_ALPHABET;
            }
            this.networks = Object.keys(this.prefixes);
            this.network = this.checkNetwork(network);
        }
        // Intermediate code
        /**
         * Creates an intermediate code (`passphrase...`) that lets someone else create EC-multiplied
         * encrypted keys for this passphrase, without knowing it.
         *
         * @param passphrase - The passphrase.
         * @param options - Optional lot (100000-999999) and sequence (0-4095), owner salt (8 bytes,
         * or 4 with lot and sequence; random by default) and scrypt cost.
         * @returns The intermediate code.
         *
         * @example
         * await BIP38.intermediateCode('TestingOneTwoThree', { lot: 199999, sequence: 1, ownerSalt: '75ed1cdeb254cb38' });
         * // 'passphraseb7ruSN4At4Rb8hPTNcAVezfsjonvUs4Qo3xSp1fBFsFPvVGSbpP2WTJMhw3mVZ'
         */
        static intermediateCode(passphrase, options) {
            return runAsync(BIP38.intermediateCodeStep(passphrase, options), options);
        }
        /** Blocking variant of `BIP38.intermediateCode`. */
        static intermediateCodeSync(passphrase, options) {
            return runSync(BIP38.intermediateCodeStep(passphrase, options), options);
        }
        static intermediateCodeStep(passphrase, options) {
            const ownerSalt = options?.ownerSalt ? getBytes(options.ownerSalt) : randomBytes(8);
            const lot = options?.lot ?? null;
            const sequence = options?.sequence ?? null;
            if (![4, 8].includes(ownerSalt.length)) {
                throw new BIP38Error('Invalid owner salt length', { expected: [8, 16], got: bytesToString(ownerSalt).length });
            }
            if (ownerSalt.length === 4 && (lot === null || sequence === null)) {
                throw new BIP38Error('Invalid owner salt length for non lot/sequence', { expected: 16, got: bytesToString(ownerSalt).length });
            }
            if ((lot !== null) !== (sequence !== null)) {
                throw new BIP38Error('Both lot & sequence are required', { detail: `got: (lot ${lot}) & (sequence ${sequence})` });
            }
            let salt;
            let ownerEntropy;
            let magic;
            let toPassFactor;
            if (lot !== null && sequence !== null) {
                if (!Number.isInteger(lot) || lot < 100000 || lot > 999999) {
                    throw new BIP38Error('Invalid lot', { expected: '100000 <= lot <= 999999', got: lot });
                }
                if (!Number.isInteger(sequence) || sequence < 0 || sequence > 4095) {
                    throw new BIP38Error('Invalid sequence', { expected: '0 <= sequence <= 4095', got: sequence });
                }
                salt = ownerSalt.slice(0, 4);
                ownerEntropy = concatBytes(salt, integerToBytes(lot * 4096 + sequence, 4));
                magic = integerToBytes(MAGIC_LOT_AND_SEQUENCE, 8);
                toPassFactor = (preFactor) => doubleSha256(concatBytes(preFactor, ownerEntropy));
            }
            else {
                salt = ownerSalt;
                ownerEntropy = ownerSalt;
                magic = integerToBytes(MAGIC_NO_LOT_AND_SEQUENCE, 8);
                toPassFactor = (preFactor) => preFactor;
            }
            return {
                password: normalize(passphrase), salt, length: 32,
                finish: (key) => {
                    const passPoint = PrivateKey.fromBytes(toPassFactor(key)).publicKey().rawCompressed();
                    return checkEncode(concatBytes(magic, ownerEntropy, passPoint));
                }
            };
        }
        // Encrypt (no EC multiply)
        /**
         * Encrypts a WIF key with a passphrase (BIP38 without EC multiply).
         *
         * @param wif - The WIF key, compressed or uncompressed.
         * @param passphrase - The passphrase.
         * @param options - Optional network (defaults to the instance's) and scrypt cost.
         * @returns The encrypted WIF (`6P...`).
         * @throws {NetworkError} If the network is unknown.
         * @throws {WIFError} If the WIF is invalid for this cryptocurrency and network.
         *
         * @example
         * await new BIP38(Bitcoin).encrypt('L44B5gGEpqEDRS9vVPz7QT35jcBG2r3CZwSwQ4fCewXAhAhqGVpP', 'TestingOneTwoThree');
         * // '6PYNKZ1EAgYgmQfmNVamxyXVWHzK5s6DGhwP4J5o44cvXdoY7sRzhtpUeo'
         */
        encrypt(wif, passphrase, options) {
            return runAsync(this.encryptStep(wif, passphrase, options), options);
        }
        /** Blocking variant of `BIP38.encrypt`. */
        encryptSync(wif, passphrase, options) {
            return runSync(this.encryptStep(wif, passphrase, options), options);
        }
        encryptStep(wif, passphrase, options) {
            const network = this.checkNetwork(options?.network);
            const [privateKey, wifType] = this.decodeWIF(wif, network);
            const compressed = wifType === 'wif-compressed';
            const flag = integerToBytes(compressed ? NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG : NO_EC_MULTIPLIED_WIF_FLAG, 1);
            const publicKey = PrivateKey.fromBytes(privateKey).publicKey();
            const address = this.address(publicKey, compressed ? 'compressed' : 'uncompressed', network);
            const addressHash = getChecksum(new TextEncoder().encode(address));
            return {
                password: normalize(passphrase), salt: addressHash, length: 64,
                finish: (key) => {
                    const derivedHalf1 = key.slice(0, 32);
                    const derivedHalf2 = key.slice(32, 64);
                    const encryptedHalf1 = aesEncrypt(derivedHalf2, xorBytes(privateKey.slice(0, 16), derivedHalf1.slice(0, 16)));
                    const encryptedHalf2 = aesEncrypt(derivedHalf2, xorBytes(privateKey.slice(16, 32), derivedHalf1.slice(16, 32)));
                    const encryptedPrivateKey = concatBytes(integerToBytes(NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2), flag, addressHash, encryptedHalf1, encryptedHalf2);
                    return encode(concatBytes(encryptedPrivateKey, getChecksum(encryptedPrivateKey)));
                }
            };
        }
        // Create new encrypted WIF (EC multiply)
        /**
         * Creates a new EC-multiplied encrypted WIF from an intermediate code, with its confirmation code.
         * Needs no passphrase, so it is fast and synchronous.
         *
         * @param intermediatePassphrase - The intermediate code (`passphrase...`) from `BIP38.intermediateCode`.
         * @param wifType - `'wif'` (uncompressed) or `'wif-compressed'`. (default: `'wif'`)
         * @param options - Optional 24-byte seed (random by default) and network.
         * @returns The encrypted WIF, confirmation code, public key, seed, public key type and address.
         * @throws {PassphraseError} If the intermediate code is invalid.
         * @throws {WIFError} If the WIF type is unknown.
         */
        createNewEncryptedWIF(intermediatePassphrase, wifType = 'wif', options) {
            const network = this.checkNetwork(options?.network);
            const seed = options?.seed ? getBytes(options.seed) : randomBytes(24);
            let decoded;
            try {
                decoded = checkDecode(intermediatePassphrase);
            }
            catch {
                throw new PassphraseError('Invalid intermediate passphrase');
            }
            if (decoded.length !== 49) {
                throw new PassphraseError('Invalid intermediate passphrase length', { expected: 49, got: decoded.length });
            }
            const magic = decoded.slice(0, 8);
            const ownerEntropy = decoded.slice(8, 16);
            const passPoint = decoded.slice(16);
            if (!WIF_TYPES.includes(wifType)) {
                throw new WIFError('Invalid wif type', { expected: WIF_TYPES, got: wifType });
            }
            const publicKeyType = wifType === 'wif' ? 'uncompressed' : 'compressed';
            let flag;
            if (equalBytes(magic, integerToBytes(MAGIC_LOT_AND_SEQUENCE, 8))) {
                flag = integerToBytes(publicKeyType === 'uncompressed'
                    ? MAGIC_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG : MAGIC_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 1);
            }
            else if (equalBytes(magic, integerToBytes(MAGIC_NO_LOT_AND_SEQUENCE, 8))) {
                flag = integerToBytes(publicKeyType === 'uncompressed'
                    ? MAGIC_NO_LOT_AND_SEQUENCE_UNCOMPRESSED_FLAG : MAGIC_NO_LOT_AND_SEQUENCE_COMPRESSED_FLAG, 1);
            }
            else {
                throw new BIP38Error('Invalid magic', {
                    expected: [
                        bytesToString(integerToBytes(MAGIC_LOT_AND_SEQUENCE, 8)), bytesToString(integerToBytes(MAGIC_NO_LOT_AND_SEQUENCE, 8))
                    ],
                    got: bytesToString(magic)
                });
            }
            const factorB = doubleSha256(seed);
            if (!isValidScalar(factorB)) {
                throw new BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
            }
            const publicKey = PublicKey.fromPoint(PublicKey.fromBytes(passPoint).point().multiply(bytesToInteger(factorB)));
            const address = this.address(publicKey, publicKeyType, network);
            const addressHash = getChecksum(new TextEncoder().encode(address));
            const scryptHash = scrypt(passPoint, concatBytes(addressHash, ownerEntropy), 64, PASS_POINT_SCRYPT);
            const derivedHalf1 = scryptHash.slice(0, 16);
            const derivedHalf2 = scryptHash.slice(16, 32);
            const key = scryptHash.slice(32);
            const encryptedHalf1 = aesEncrypt(key, xorBytes(seed.slice(0, 16), derivedHalf1));
            const encryptedHalf2 = aesEncrypt(key, xorBytes(concatBytes(encryptedHalf1.slice(8), seed.slice(16)), derivedHalf2));
            const encryptedWIF = checkEncode(concatBytes(integerToBytes(EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2), flag, addressHash, ownerEntropy, encryptedHalf1.slice(0, 8), encryptedHalf2));
            const pointB = PrivateKey.fromBytes(factorB).publicKey().rawCompressed();
            const pointBPrefix = integerToBytes((scryptHash[63] & 1) ^ pointB[0], 1);
            const pointBHalf1 = aesEncrypt(key, xorBytes(pointB.slice(1, 17), derivedHalf1));
            const pointBHalf2 = aesEncrypt(key, xorBytes(pointB.slice(17), derivedHalf2));
            const confirmationCode = checkEncode(concatBytes(integerToBytes(CONFIRMATION_CODE_PREFIX, 5), flag, addressHash, ownerEntropy, pointBPrefix, pointBHalf1, pointBHalf2));
            return {
                encryptedWIF,
                confirmationCode,
                publicKey: bytesToString(publicKeyType === 'compressed' ? publicKey.rawCompressed() : publicKey.rawUncompressed()),
                seed: bytesToString(seed),
                publicKeyType,
                address
            };
        }
        confirmCode(passphrase, confirmationCode, options) {
            return runAsync(this.confirmCodeStep(passphrase, confirmationCode, options), options);
        }
        confirmCodeSync(passphrase, confirmationCode, options) {
            return runSync(this.confirmCodeStep(passphrase, confirmationCode, options), options);
        }
        confirmCodeStep(passphrase, confirmationCode, options) {
            const network = this.checkNetwork(options?.network);
            let decoded;
            try {
                decoded = checkDecode(confirmationCode);
            }
            catch {
                throw new BIP38Error('Invalid confirmation code');
            }
            if (decoded.length !== 51) {
                throw new BIP38Error('Invalid confirmation code length', { expected: 102, got: decoded.length });
            }
            const prefix = integerToBytes(CONFIRMATION_CODE_PREFIX, 5);
            if (!equalBytes(decoded.slice(0, 5), prefix)) {
                throw new BIP38Error('Invalid confirmation code prefix', { expected: bytesToString(prefix), got: bytesToString(decoded.slice(0, 5)) });
            }
            const flag = decoded[5];
            const addressHash = decoded.slice(6, 10);
            const ownerEntropy = decoded.slice(10, 18);
            const encryptedPointB = decoded.slice(18);
            const lotAndSequence = FLAGS.lotAndSequence.includes(flag) ? ownerEntropy.slice(4) : null;
            const ownerSalt = lotAndSequence ? ownerEntropy.slice(0, 4) : ownerEntropy;
            return {
                password: normalize(passphrase), salt: ownerSalt, length: 32,
                finish: (preFactor) => {
                    const passFactor = lotAndSequence ? doubleSha256(concatBytes(preFactor, ownerEntropy)) : preFactor;
                    if (!isValidScalar(passFactor)) {
                        throw new BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
                    }
                    const passPoint = PrivateKey.fromBytes(passFactor).publicKey().rawCompressed();
                    const scryptHash = scrypt(passPoint, concatBytes(addressHash, ownerEntropy), 64, PASS_POINT_SCRYPT);
                    const key = scryptHash.slice(32);
                    const pointB = concatBytes(integerToBytes(encryptedPointB[0] ^ (scryptHash[63] & 1), 1), xorBytes(aesDecrypt(key, encryptedPointB.slice(1, 17)), scryptHash.slice(0, 16)), xorBytes(aesDecrypt(key, encryptedPointB.slice(17)), scryptHash.slice(16, 32)));
                    let publicKey;
                    try {
                        publicKey = PublicKey.fromPoint(PublicKey.fromBytes(pointB).point().multiply(bytesToInteger(passFactor)));
                    }
                    catch {
                        // A wrong passphrase decrypts point B into bytes that are not a curve point
                        throw new PassphraseError('Incorrect passphrase');
                    }
                    const publicKeyType = FLAGS.compression.includes(flag) ? 'compressed' : 'uncompressed';
                    const address = this.address(publicKey, publicKeyType, network);
                    if (!equalBytes(getChecksum(new TextEncoder().encode(address)), addressHash)) {
                        throw new PassphraseError('Incorrect passphrase');
                    }
                    if (!options?.detail)
                        return address;
                    return {
                        publicKey: bytesToString(publicKeyType === 'compressed' ? publicKey.rawCompressed() : publicKey.rawUncompressed()),
                        publicKeyType,
                        address,
                        ...lotAndSequenceOf(lotAndSequence)
                    };
                }
            };
        }
        decrypt(encryptedWIF, passphrase, options) {
            return runAsync(this.decryptStep(encryptedWIF, passphrase, options), options);
        }
        decryptSync(encryptedWIF, passphrase, options) {
            return runSync(this.decryptStep(encryptedWIF, passphrase, options), options);
        }
        decryptStep(encryptedWIF, passphrase, options) {
            const network = this.checkNetwork(options?.network);
            const decoded = decode(encryptedWIF);
            if (decoded.length !== 43) {
                throw new WIFError('Invalid encrypted WIF length', { expected: 43, got: decoded.length });
            }
            const prefix = decoded.slice(0, 2);
            const flag = decoded[2];
            const addressHash = decoded.slice(3, 7);
            if (equalBytes(prefix, integerToBytes(NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2))) {
                let wifType;
                if (flag === NO_EC_MULTIPLIED_WIF_FLAG) {
                    wifType = 'wif';
                }
                else if (flag === NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG) {
                    wifType = 'wif-compressed';
                }
                else {
                    throw new BIP38Error('Invalid flag', {
                        expected: [
                            bytesToString(integerToBytes(NO_EC_MULTIPLIED_WIF_FLAG, 1)),
                            bytesToString(integerToBytes(NO_EC_MULTIPLIED_WIF_COMPRESSED_FLAG, 1))
                        ],
                        got: bytesToString(integerToBytes(flag, 1))
                    });
                }
                const publicKeyType = wifType === 'wif' ? 'uncompressed' : 'compressed';
                return {
                    password: normalize(passphrase), salt: addressHash, length: 64,
                    finish: (key) => {
                        const derivedHalf1 = key.slice(0, 32);
                        const derivedHalf2 = key.slice(32, 64);
                        const privateKey = xorBytes(aesDecrypt(derivedHalf2, decoded.slice(7, 39)), derivedHalf1);
                        if (!isValidScalar(privateKey)) {
                            throw new BIP38Error('Invalid Non-EC encrypted WIF (Wallet Import Format)');
                        }
                        const publicKey = PrivateKey.fromBytes(privateKey).publicKey();
                        const address = this.address(publicKey, publicKeyType, network);
                        if (!equalBytes(getChecksum(new TextEncoder().encode(address)), addressHash)) {
                            throw new PassphraseError('Incorrect passphrase');
                        }
                        return this.decrypted(privateKey, wifType, publicKey, publicKeyType, address, null, null, network, options);
                    }
                };
            }
            if (equalBytes(prefix, integerToBytes(EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2))) {
                const ownerEntropy = decoded.slice(7, 15);
                const encryptedHalf1Half1 = decoded.slice(15, 23);
                const encryptedHalf2 = decoded.slice(23, -4);
                const lotAndSequence = FLAGS.lotAndSequence.includes(flag) ? ownerEntropy.slice(4) : null;
                const ownerSalt = lotAndSequence ? ownerEntropy.slice(0, 4) : ownerEntropy;
                return {
                    password: normalize(passphrase), salt: ownerSalt, length: 32,
                    finish: (preFactor) => {
                        const passFactor = lotAndSequence ? doubleSha256(concatBytes(preFactor, ownerEntropy)) : preFactor;
                        if (!isValidScalar(passFactor)) {
                            throw new BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
                        }
                        const passPoint = PrivateKey.fromBytes(passFactor).publicKey().rawCompressed();
                        const encryptedSeedB = scrypt(passPoint, concatBytes(addressHash, ownerEntropy), 64, PASS_POINT_SCRYPT);
                        const key = encryptedSeedB.slice(32);
                        const half2AndSeedBLast8 = xorBytes(aesDecrypt(key, encryptedHalf2), encryptedSeedB.slice(16, 32));
                        const encryptedHalf1 = concatBytes(encryptedHalf1Half1, half2AndSeedBLast8.slice(0, 8));
                        const seedB = concatBytes(xorBytes(aesDecrypt(key, encryptedHalf1), encryptedSeedB.slice(0, 16)), half2AndSeedBLast8.slice(8));
                        const factorB = doubleSha256(seedB);
                        if (!isValidScalar(factorB)) {
                            throw new BIP38Error('Invalid EC encrypted WIF (Wallet Import Format)');
                        }
                        const privateKey = integerToBytes((bytesToInteger(passFactor) * bytesToInteger(factorB)) % NP, 32);
                        const publicKey = PrivateKey.fromBytes(privateKey).publicKey();
                        const compressed = FLAGS.compression.includes(flag);
                        const publicKeyType = compressed ? 'compressed' : 'uncompressed';
                        const address = this.address(publicKey, publicKeyType, network);
                        if (!equalBytes(getChecksum(new TextEncoder().encode(address)), addressHash)) {
                            throw new PassphraseError('Incorrect passphrase');
                        }
                        return this.decrypted(privateKey, compressed ? 'wif-compressed' : 'wif', publicKey, publicKeyType, address, seedB, lotAndSequence, network, options);
                    }
                };
            }
            throw new BIP38Error('Invalid prefix', {
                expected: [
                    bytesToString(integerToBytes(NO_EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2)),
                    bytesToString(integerToBytes(EC_MULTIPLIED_PRIVATE_KEY_PREFIX, 2))
                ],
                got: bytesToString(prefix)
            });
        }
        // Helpers
        decrypted(privateKey, wifType, publicKey, publicKeyType, address, seed, lotAndSequence, network, options) {
            const wif = this.encodeWIF(privateKey, wifType, network);
            if (!options?.detail)
                return wif;
            return {
                wif,
                privateKey: bytesToString(privateKey),
                wifType,
                publicKey: bytesToString(publicKeyType === 'compressed' ? publicKey.rawCompressed() : publicKey.rawUncompressed()),
                publicKeyType,
                seed: seed ? bytesToString(seed) : null,
                address,
                ...lotAndSequenceOf(lotAndSequence)
            };
        }
        checkNetwork(network) {
            const name = network ?? this.network;
            if (typeof name !== 'string' || !this.networks.includes(name.toLowerCase())) {
                throw new NetworkError('Wrong network type', { expected: this.networks, got: name });
            }
            return name.toLowerCase();
        }
        networkOf(network) {
            return this.prefixes[network];
        }
        address(publicKey, publicKeyType, network) {
            // Always the Bitcoin alphabet, as python-bip38 does, so keys made by either library decrypt in the other
            return P2PKHAddress.encode(publicKey, {
                addressPrefix: this.networkOf(network).addressPrefix,
                publicKeyType,
                alphabet: BITCOIN_ALPHABET
            });
        }
        /** Decodes a WIF of this cryptocurrency and network, checking its checksum and prefix. */
        decodeWIF(wif, network) {
            let raw;
            try {
                raw = checkDecode(wif);
            }
            catch {
                throw new WIFError('Invalid Wallet Import Format (WIF)');
            }
            const prefix = integerToBytes(this.networkOf(network).wifPrefix);
            if (!equalBytes(raw.slice(0, prefix.length), prefix)) {
                throw new WIFError('Invalid Wallet Import Format (WIF) prefix', {
                    expected: bytesToString(prefix), got: bytesToString(raw.slice(0, prefix.length))
                });
            }
            const body = raw.slice(prefix.length);
            if (body.length === 32)
                return [body, 'wif'];
            if (body.length === 33 && body[32] === 0x01)
                return [body.slice(0, 32), 'wif-compressed'];
            throw new WIFError('Invalid Wallet Import Format (WIF) length', { expected: [32, 33], got: body.length });
        }
        encodeWIF(privateKey, wifType, network) {
            const payload = concatBytes(integerToBytes(this.networkOf(network).wifPrefix), privateKey, wifType === 'wif-compressed' ? new Uint8Array([0x01]) : new Uint8Array());
            return checkEncode(payload);
        }
    }

    exports.BIP38 = BIP38;
    exports.BIP38Error = BIP38Error;
    exports.CryptocurrencyError = CryptocurrencyError;
    exports.NetworkError = NetworkError;
    exports.PassphraseError = PassphraseError;
    exports.Secp256k1Error = Secp256k1Error;
    exports.WIFError = WIFError;
    exports.consts = consts;
    exports.cryptocurrencies = cryptocurrencies;
    exports.info = info;

    Object.defineProperty(exports, '__esModule', { value: true });

}));
//# sourceMappingURL=bip38.umd.js.map
