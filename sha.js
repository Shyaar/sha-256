const hasher = require('crypto');
const ellipticCurve = require('elliptic').ec;


const ec = new ellipticCurve('secp256k1');


const message = 'Testing!';
const msgHash = hasher.createHash('sha256').update(message).digest('hex');

console.log('Message Hash:', msgHash);


