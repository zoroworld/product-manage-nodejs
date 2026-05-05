✔ app.js handles:
middleware (cors, json, auth)
routes
request handling logic

✔ server.js handles:
database connection
starting server
environment config



🚀 When to use middleware

You use middleware when you want to:

✔ 1. Authentication

Check if user is logged in (JWT, token)

✔ 2. Logging

Print request details

✔ 3. Validation

Check request body before sending to controller

✔ 4. Authorization

Check role (admin/user)

✔ 5. Error handling

Catch errors globally