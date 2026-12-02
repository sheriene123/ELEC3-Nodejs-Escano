// Full Name: Sheriene Escano
// Section: IV-BSIT C
// Activity Code: N4
// Date: December 3, 2026

const http = require("node:http");

const port = 8000;
const host = "127.0.0.1";

const server = http.createServer((request, response) => {
    if (request.url === "/") {
        response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        response.end("<!doctype html><html lang='en'><title>Home</title><h1>Home</h1><p>Sheriene Escano | IV-BSIT C</p></html>");
        return;
    }

    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Page not found");
});

server.listen(port, host, () => {
    console.log(`Server running at http://${host}:${port}`);
});
