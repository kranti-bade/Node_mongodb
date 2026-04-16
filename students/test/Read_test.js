const Student1 = require("../src/student");
require('./test_helper'); // make sure DB is connected

describe("Read the data", () => {

  beforeEach(async () => {
    await Student1.insertMany([
      { name: "Jason" },
      { name: "Kiran" },
      { name: "Riya" }
    ]);
  });

  it('find all Students', async () => {
    const students = await Student1.find({}); //  get ALL records
    console.log(students); // print all students
  });

});