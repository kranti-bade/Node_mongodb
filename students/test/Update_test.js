const assert = require("assert");
const Student1 = require('../src/student');
require('./test_helper');

describe("Updating Records", function () {
  this.timeout(5000);
  beforeEach(async () => {
    await Student1.deleteMany({});
    await Student1.insertMany([
      { name: "Jason" },
      { name: "Kiran" },
      { name: "Riya" }
    ]);
  });
  it('set and save', async () => {
    const student = await Student1.findOne({ name: "Riya" });
    assert(student !== null); // debug check
    student.set({ name: 'Alex' });
    await student.save();
    const updated = await Student1.findOne({ name: "Alex" });
    console.log(updated);
    assert(updated !== null);
    assert(updated.name === "Alex");
  });

});