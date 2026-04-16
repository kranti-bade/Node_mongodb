const assert = require('assert');
const Student1 = require('../src/student');
require('./test_helper');

describe("Insert multiple records", () => {

  it("Insert many students", async () => {
    const result = await Student1.insertMany([
      { name: "Kiran" },
      { name: "Amit" },
      { name: "Riya" }
    ]);
    assert(result.length === 3); // check 3 records inserted
  });

});