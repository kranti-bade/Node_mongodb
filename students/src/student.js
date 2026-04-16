const mongoose = require('mongoose');
const StudentSchema = new mongoose.Schema({
  name: String
});
const Student1 = mongoose.model('student', StudentSchema);
module.exports = Student1;