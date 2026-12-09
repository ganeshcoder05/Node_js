import http from "http";

const server = http.createServer((req,res)=>{
    console.log(`Worker ${process.pid} started Handling Req: ${req.url}`);
    res.writeHead(200,{'Content-type' : 'text/plain'});
    res.end(`Hello From Worker ${process.pid}\n`)

    if(typeof process.send === 'function'){
        process.send(`Worker ${process.pid} is ResPonding!`)
    }

});

server.listen(4000,()=>{
    console.log(`Worker ${process.pid} is tunning on HTTP Server on Port: 4000`);
});

process.on("message",(message)=>{
    console.log(`Worker ${process.pid} recived message: ${message}`);
})