# N5 - Student REST API

From the repository root, run:

```powershell
node set2/n5-api/index.js
```

Use http://127.0.0.1:8001 as the base URL. The API starts with three sample students. Changes are stored in memory and reset when the server restarts.

| Method | Endpoint | Result |
|---|---|---|
| GET | /api/students | List all student records (200). |
| GET | /api/students/:id | Get one student (200), or return 404 for a missing ID. |
| POST | /api/students | Add a student and return the new record (201). |
| PUT | /api/students/:id | Replace the student's name and section (200), or return 404 for a missing ID. |
| DELETE | /api/students/:id | Delete a student and return a JSON confirmation (200), or return 404 for a missing ID. |

For POST and PUT, set Content-Type to application/json and send both fields:

```json
{"name":"Leo Garcia","section":"IV-BSIT C"}
```

POST assigns the ID automatically. Use the returned ID to look up, update, or delete that record.
