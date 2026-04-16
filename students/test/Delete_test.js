const assert = require('assert');
const Student1 = require('../src/student');
require('./test_helper'); // make sure DB is connected

describe("Delete the records", () => {
  let stud;
  beforeEach(async () => {
    await Student1.deleteMany({});
    stud = new Student1({ name: 'Kiran' });
    await stud.save();
  });

  it('delete by id', async () => {
    await Student1.findByIdAndDelete(stud._id);
    const student = await Student1.findOne({ name: 'Kiran' });
    assert(student === null);
  });
});