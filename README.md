# ELEC3-Nodejs-Escano

- **Full Name:** Sheriene Escano
- **Section:** IV-BSIT C
- **Course:** ELEC 3 - Node.js

## Activities

| Activity | Description | Folder |
|---|---|---|
| N1 - Project Setup and Package Management | Initialize an npm project, install dependencies, and run a start script | [set1/n1-setup](set1/n1-setup) |
| N2 - Modular Calculator | Run five arithmetic operations from the command line | [set1/n2-calculator](set1/n2-calculator) |
| N3 - File Manager | Create, read, append, delete, and list text files | [set1/n3-file-manager](set1/n3-file-manager) |
| N4 - Basic HTTP Server | Serve Home, About, and Contact pages with a 404 fallback | [set2/n4-server](set2/n4-server) |
| N5 - Student REST API | List, find, add, update, and delete student records as JSON | [set2/n5-api](set2/n5-api) |
| N6 - Middleware and API Testing | Log requests, set JSON headers, and test the student API in Postman | [set2/n6-middleware](set2/n6-middleware) |

## How to Run N1

From the repository root in PowerShell:

```powershell
cd set1/n1-setup
npm.cmd install
npm.cmd start
```

## N1 Screenshots

![Terminal showing the installed Node.js and npm versions](set1/n1-setup/screenshots/n1-version-check.png)

![Completed package.json showing project metadata, start script, and dependencies](set1/n1-setup/screenshots/n1-package-json.png)

![Terminal showing the npm start output](set1/n1-setup/screenshots/n1-npm-start.png)

## How to Run N2

From the repository root in PowerShell:

```powershell
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 4 5
node index.js divide 12 3
node index.js average 10 20 30
```

![N2 terminal output showing all five operations and both required errors](set1/n2-calculator/screenshots/n2-operations-and-errors.png)

## How to Run N3

From the repository root in PowerShell:

```powershell
cd set1/n3-file-manager
node index.js create demo.txt "Temporary demo"
node index.js read demo.txt
node index.js update demo.txt " - updated"
node index.js list
node index.js delete demo.txt
```

![N3 terminal output showing create, read, update, delete, and missing-file errors](set1/n3-file-manager/screenshots/n3-create-read-update-delete.png)

![N3 terminal output listing the full paths, names, extensions, and contents of the three sample files](set1/n3-file-manager/screenshots/n3-list.png)

## How to Run N4

From the repository root:

```powershell
node set2/n4-server/index.js
```

Open Home at http://127.0.0.1:8000/, then try /about, /contact, and /missing.

![N4 Home page](set2/n4-server/screenshots/n4-home.png)

![N4 About page](set2/n4-server/screenshots/n4-about.png)

![N4 Contact page](set2/n4-server/screenshots/n4-contact.png)

![N4 missing page response](set2/n4-server/screenshots/n4-not-found.png)

## How to Run N5

```powershell
node set2/n5-api/index.js
```

The server runs on http://127.0.0.1:8001. See the [N5 endpoint guide](set2/n5-api/README.md) for request examples and response statuses.

![N5 browser output showing the three student records returned by GET /api/students](set2/n5-api/screenshots/n5-get-students.png)

## How to Run N6

From the repository root:

```powershell
node set2/n6-middleware/index.js
```

Use http://127.0.0.1:8002 in Postman. The routes and request bodies match the [N5 endpoint guide](set2/n5-api/README.md). The request logger prints a UTC timestamp, HTTP method, and URL. The JSON middleware sets the response content type before routing.

| Postman request | Evidence |
|---|---|
| GET /api/students | [200 OK and student list](set2/n6-middleware/screenshots/n6-get-students.png) |
| GET /api/students/2 | [200 OK and student record](set2/n6-middleware/screenshots/n6-get-student.png) |
| POST /api/students | [201 Created and new record](set2/n6-middleware/screenshots/n6-post-student.png) |
| PUT /api/students/4 | [200 OK and updated record](set2/n6-middleware/screenshots/n6-put-student.png) |
| DELETE /api/students/4 | [200 OK and delete confirmation](set2/n6-middleware/screenshots/n6-delete-student.png) |

![N6 successful DELETE response and timestamped terminal logs for all five endpoints](set2/n6-middleware/screenshots/n6-delete-student.png)
