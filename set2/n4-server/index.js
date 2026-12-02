// Full Name: Sheriene Escano
// Section: IV-BSIT C
// Activity Code: N4
// Date: December 3, 2026

const http = require("node:http");

const port = 8000;
const host = "127.0.0.1";

const pages = new Map([
    ["/", ["Home", "Sheriene Escano | IV-BSIT C"]],
    ["/about", ["About", "I'm Sheriene Escano, a fourth-year BSIT student learning Node.js."]],
    ["/contact", ["Contact", '<a href="https://github.com/sheriene123">Sheriene Escano on GitHub</a>']],
]);

const server = http.createServer((request, response) => {
    const pathname = request.url.split("?", 1)[0];
    const page = pages.get(pathname);

    if (!page) {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Page not found");
        return;
    }

    const [title, content] = page;
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    response.end(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${title}</title></head>
<body><h1>${title}</h1><p>${content}</p></body>
</html>`);
});

server.listen(port, host, () => {
    console.log(`Server running at http://${host}:${port}`);
});
