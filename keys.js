const hasher = require("crypto");
const ellipticCurve = require("elliptic").ec;

const ec = new ellipticCurve("secp256k1");

const key = ec.genKeyPair();
const publicKey = key.getPublic("hex");
const privateKey = key.getPrivate("hex");

console.log("Private Key:", privateKey);
console.log("Public Key:", publicKey);
