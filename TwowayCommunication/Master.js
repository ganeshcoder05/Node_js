import cluster from "cluster";
import os from "os";

const numCPUs = os.cpus().length; //get the no. of cpu cores

if (cluster.isPrimary) {
    console.log(`Master Process ${process.pid} is running`);

    for (let i = 0; i < numCPUs; i++) {
       const worker = cluster.fork(); //create a worker process for each cpu core
       console.log(` Forked Worker  ${worker.process.pid} is created`);

       worker.send(`hello worker ${worker.process.pid}`); //send message to worker process

       worker.on("message", (msg) => {
        console.log(`Master received message from Worker Process ${worker.process.pid}: ${msg}`);
       });
    }


    //restart worker is they crash
    cluster.on("exit", (worker) => {
        console.log(`Worker Process ${worker.process.pid} died. Restarting...`);
        cluster.fork(); //create a new worker process
    });
}else {
    console.log(`Worker ${process.pid} is Starting`);
    import ('./worker.js');
}