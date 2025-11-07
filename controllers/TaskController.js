const Task = require('../models/Task');

module.exports.getAllTask = (req, res, next) => {
    const tasks = Task.findAlll();
    res.status(201).send(tasks)
}

module.exports.createTask = (req, res) => {
    const { body } = req;
  
    if (!body || !body.body) {
      return res.status(400).send('Field "body" is required');
    }
  
    const task = new Task(body);
    task.addTask();
    res.status(201).send(task);
  };

  module.exports.getOneTask = (req, res, next) => {
    const { taskId } = req.params;
  
    const task = Task.findOne(Number(taskId));
    if (task) {
      res.status(200).send(task);
    } else {
      res.status(404).end();
    }
  };

  module.exports.updateTask = (req, res) => {
    const {body, params:{taskId}}=req;
    const task = Task.findOne(Number(taskId));
  
    if (task) {
      const updateTask = task.updateTask(body);
      res.status(200).send(updateTask);
    } else {
      res.status(404).end();
    }
  };
  
  module.exports.deleteTask = (req, res, next) => {
    const { taskId } = req.params;
    const task = Task.findOne(Number(taskId));
    if (task) {
      task.deleteTask();
      res.status(200).send(task);
    } else {
      res.status(404).end();
    }
  };
