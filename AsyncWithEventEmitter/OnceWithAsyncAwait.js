import {once} from 'events';

async function main(){
    const myEmitter = new EventEmitter();

    setTimeout(() => {
        myEmitter.emit('ready', 'Server Started');
    }, 3000);
    console.log('Waiting for an Event....');

    const [message] = await once(myEmitter, 'ready');
    console.log('Event Received:');
};


main();
