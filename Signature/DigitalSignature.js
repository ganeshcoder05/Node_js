
import crypto from "crypto";

const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: "spki",
    format: "pem",
  },
  privateKeyEncoding: {
    type: "pkcs8",
    format: "pem",
  },
});

console.log("Public Key:", publicKey);
console.log("Private Key:", privateKey);

// Sign data
function signData(data) {
  const sign = crypto.createSign("SHA256");
  sign.update(data);
  sign.end();

  return sign.sign(privateKey, "hex");
}

const data = "This is a secret message";
const signature = signData(data);

console.log("Digital Signature:", signature);

// Verify digital signature
function verifySignature(data, signature) {
  const verify = crypto.createVerify("SHA256");
  verify.update(data);
  verify.end();

  return verify.verify(publicKey, signature, "hex");
}

const isVerified = verifySignature(data, signature);
console.log("Signature Verified:", isVerified);

// JSON
const jsonData = JSON.stringify({
  user: "Ganesh Jain",
  id: 10
});

const jsonSignature = signData(jsonData);

console.log("JSON Data:", jsonData);
console.log("JSON Signature:", jsonSignature);

const isJsonVerified = verifySignature(jsonData, jsonSignature);
console.log("JSON Signature Verified:", isJsonVerified);
