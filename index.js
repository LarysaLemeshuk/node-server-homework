const express = require('express');
const { validateTask } = require('./middlewares/validateTask');
const TaskController = require('./controllers/TaskController');
const app = express();

const bodyParser = express.json();
const PORT = 5002;

app.get('/tasks', bodyParser, TaskController.getAllTask);

app.post('/tasks', bodyParser, TaskController.createTask);

app.get('/tasks/:taskId', TaskController.getOneTask);

app.put('/tasks/:taskId', bodyParser, TaskController.updateTask);

app.delete('/tasks/:taskId', TaskController.deleteTask);

app.listen(PORT, () => {
  console.log(`👍 Server started on port ${PORT}`);
});
