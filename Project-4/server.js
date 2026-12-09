import cluster from "cluster";
import os from "os";
import http from "http";

const numCPUs = os.cpus().length; //get the no. of cpu cores

if (cluster.isPrimary) {
    console.log(`Primary Process ${process.pid} is running`);

    for (let i = 0; i < numCPUs; i++) {
        cluster.fork(); //create a worker process for each cpu core
    }

    //restart worker process if crash
    cluster.on("exit", (worker, code, signal) => {
        console.log(`Worker Process ${worker.process.pid} died. Restarting...`);
        cluster.fork(); //create a new worker process
    });
    cluster.on("message", (worker, msg) => {
        console.log(`Primary recived ${process.pid} received message from Worker Process ${worker.process.pid}: ${msg.msg}`);
    });
}else {
    //worker process code
    const server = http.createServer((req, res) => {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end(`Handle by worker ${process.pid}`);
    })
    process.send({msg: `Worker Process ${process.pid} is ready`}); //send message to primary process
    process.on("message", (msg) => {
        console.log(`Worker Process ${process.pid} received message: ${msg}`);
    });
    server.listen(4000, () => {
        console.log(`Server running at http://localhost:4000/`);
    });
}