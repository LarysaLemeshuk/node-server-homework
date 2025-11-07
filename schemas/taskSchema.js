const yup = require('yup');

module.exports.taskSchema = yup.object({
  body: yup
    .string()
    .required('Field "body" is required')
    .min(3, 'Task text must be at least 3 characters long'),
  isDone: yup.boolean().default(false),
});
