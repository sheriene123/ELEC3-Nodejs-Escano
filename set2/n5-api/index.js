// Full Name: Sheriene Escano
// Section: IV-BSIT C
// Activity Code: N5
// Date: December 3, 2026

const http = require("node:http");

const students = [
    { id: 1, name: "Ana Reyes", section: "IV-BSIT C" },
    { id: 2, name: "Juan Cruz", section: "IV-BSIT C" },
    { id: 3, name: "Mia Santos", section: "IV-BSIT C" },
];

function sendJson(response, status, body) {
    response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify(body));
}

const server = http.createServer((request, response) => {
    const pathname = request.url.split("?", 1)[0];

    if (request.method === "GET" && pathname === "/api/students") {
        return sendJson(response, 200, students);
    }

    const match = /^\/api\/students\/(\d+)$/.exec(pathname);
    if (request.method === "GET" && match) {
        const student = students.find(({ id }) => id === Number(match[1]));
        return student
            ? sendJson(response, 200, student)
            : sendJson(response, 404, { message: "Student not found" });
    }

    sendJson(response, 404, { message: "Route not found" });
});

server.listen(8001, "127.0.0.1", () => {
    console.log("N5 API running at http://127.0.0.1:8001");
});
