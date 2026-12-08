import crypto from 'crypto';


//function to generate secure random key and iv
function generatePassword(length=16)    {
    return crypto.randomBytes(length).toString('hex').slice(0,length);

}
//function to hash password using sha256
function hashPassword(password, salt=crypto.randomBytes(16).toString('hex'))    {
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha256').toString('hex');
    return {salt, hash};
}

function verifyPassword(password, salt, hash){
    const hashTocompare = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha256').toString('hex');
    return hash === hashTocompare;
}

//driver method

const password = generatePassword();
console.log('Generated Password:', password);

const {salt, hash} = hashPassword(password);
console.log('Salt:', salt);
console.log('Hash:', hash);

const isPasswordValid = verifyPassword(password, salt, hash);
console.log('Password Match:', isPasswordValid);