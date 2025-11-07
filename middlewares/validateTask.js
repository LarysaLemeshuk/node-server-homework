const { taskSchema } = require('../schemas/taskSchema');

module.exports.validateTask = async (req, res, next) => {
  try {
    await taskSchema.validate(req.body);

    return next();
  } catch (error) {
    res.status(400).send(error.errors);
  }
};
