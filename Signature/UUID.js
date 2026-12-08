import {randomUUID} from 'crypto';
import {v4 as uuidv4} from 'uuid';
const uuid = randomUUID();
console.log('Generated UUID:', uuid);

const uuid_dev = uuidv4();
console.log('Generated UUID v4:', uuid_dev);

//based on TimeStamp
const uuid_time = uuidv4({ msecs: new Date().getTime() });
console.log('Generated UUID based on Timestamp:', uuid_time);

//generated multiple UUIDs
const uuids = Array.from({ length: 5 }, () => randomUUID());
console.log('Generated Multiple UUIDs:', uuids);