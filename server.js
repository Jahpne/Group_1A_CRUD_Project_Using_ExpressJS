const express = require('express');
const app = express();

app.use(express.json()); // middleware tells express if req has json, parse into req.body

const TaskRouter = require('./Routes/task');

app.use('/api/tasks', TaskRouter); //  Middleware any url starting with api/task should use taskRoute
const PORT = 4000;

app.listen(PORT, () => {
  console.log(`...data on http://localhost:${PORT}`)
})