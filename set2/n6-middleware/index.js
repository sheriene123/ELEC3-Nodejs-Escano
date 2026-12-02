// Full Name: Sheriene Escano
// Section: IV-BSIT C
// Activity Code: N6
// Date: December 3, 2026

const http = require("node:http");

const students = [
    { id: 1, name: "Ana Reyes", section: "IV-BSIT C" },
    { id: 2, name: "Juan Cruz", section: "IV-BSIT C" },
    { id: 3, name: "Mia Santos", section: "IV-BSIT C" },
];

function sendJson(response, status, body) {
    response.statusCode = status;
    response.end(JSON.stringify(body));
}

let nextId = 4;

async function readStudent(request) {
    const chunks = [];
    let size = 0;
    for await (const chunk of request) {
        size += chunk.length;
        // Drain the request while keeping memory use bounded.
        if (size <= 16384) chunks.push(chunk);
    }
    if (size > 16384) {
        return { status: 413, message: "Request body is too large" };
    }

    let student;
    try {
        student = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
        return { status: 400, message: "Invalid JSON" };
    }

    const name = typeof student?.name === "string" ? student.name.trim() : "";
    const section = typeof student?.section === "string" ? student.section.trim() : "";
    if (!name || !section) {
        return { status: 400, message: "Name and section are required" };
    }
    return { details: { name, section } };
}

async function handleRequest(request, response) {
    const pathname = request.url.split("?", 1)[0];
    const collection = pathname === "/api/students";
    const match = /^\/api\/students\/(\d+)$/.exec(pathname);
    if (!collection && !match) {
        return sendJson(response, 404, { message: "Route not found" });
    }

    const method = request.method;
    const allowed = collection ? ["GET", "POST"] : ["GET", "PUT", "DELETE"];
    if (!allowed.includes(method)) {
        response.setHeader("Allow", allowed.join(", "));
        return sendJson(response, 405, { message: "Method not allowed" });
    }

    if (collection && method === "GET") {
        return sendJson(response, 200, students);
    }

    const id = match ? Number(match[1]) : null;
    if (method === "GET") {
        const student = students.find((record) => record.id === id);
        return student
            ? sendJson(response, 200, student)
            : sendJson(response, 404, { message: "Student not found" });
    }

    if (method === "DELETE") {
        const index = students.findIndex((record) => record.id === id);
        if (index === -1) return sendJson(response, 404, { message: "Student not found" });
        students.splice(index, 1);
        return sendJson(response, 200, { message: "Student deleted", id });
    }

    const { details, status, message } = await readStudent(request);
    if (!details) return sendJson(response, status, { message });

    if (method === "POST") {
        const student = { id: nextId++, ...details };
        students.push(student);
        response.setHeader("Location", `/api/students/${student.id}`);
        return sendJson(response, 201, student);
    }

    const index = students.findIndex((record) => record.id === id);
    if (index === -1) return sendJson(response, 404, { message: "Student not found" });
    const student = { id, ...details };
    students[index] = student;
    return sendJson(response, 200, student);
}

function logRequest(request, response, next) {
    console.log(`${new Date().toISOString()} ${request.method} ${request.url}`);
    next();
}
function setJsonHeader(request, response, next) {
    response.setHeader("Content-Type", "application/json; charset=utf-8");
    next();
}

const server = http.createServer((request, response) => {
    // Run both middleware functions before dispatching to the API routes.
    logRequest(request, response, () => {
        setJsonHeader(request, response, () => {
            handleRequest(request, response).catch((error) => {
                if (response.destroyed) return;
                console.error(error.message);
                sendJson(response, 500, { message: "Internal server error" });
            });
        });
    });
});

server.listen(8002, "127.0.0.1", () => {
    console.log("N6 API running at http://127.0.0.1:8002");
});
