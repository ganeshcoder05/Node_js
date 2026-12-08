import crypto from "crypto";

//1.Hashing Data
const hash= crypto.createHash("sha256").update("Hello World").digest("hex");
console.log(hash);

//2.HMAC
const hmac= crypto.createHmac("sha256","my_secret_key").update(data).digest("hex");
console.log(hmac);

//3.Genrating Random Bytes
const randomBytes = crypto.randomBytes(16).toString("hex");
console.log(randomBytes);

//4.encrypt and decrypt data
const algorithm = "aes-256-cbc";
const key = crypto.randomBytes(32);//256 key
const iv = crypto.randomBytes(16);

function encrypt(text) {
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(text, 'utf-8', 'hex');
    encrypted += cipher.final("hex");
    return encrypted;
}

function decrypt(encryptedText) {
    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(encryptedText, 'hex', 'utf-8');
    decrypted += decipher.final("utf-8");
    return decrypted;
}


const encrypted = encrypt(data);
console.log("Encrypted Data:", encrypted);

const decrypted = decrypt(encrypted);
console.log("Decrypted Data:", decrypted);


//6.PBKDF

crypto

