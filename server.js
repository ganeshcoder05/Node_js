const http = require("http");
const port = 3000;
const server = http.createServer((req, res) => {
	res.writeHead(200, "response successfull", {
		"content-type": "text/plain",
	});
	res.write("I am testing\n");
	res.end();
});

server.listen(port, () => {
	console.log(`Server running at port ${port}`);
});