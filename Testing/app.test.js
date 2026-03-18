const sortingByAge = require("./app");

test("testing if the first user is Elon after sorting", () => {
  const sortedData = sortingByAge();

  expect(sortedData[0].name).toBe("Elon");
});

test("testing if the sorted data has length of 4", () => {
  const sortedData = sortingByAge();

  expect(sortedData).toHaveLength(4);
});

test("testing if the sorted data is not undefined", () => {
  const sortedData = sortingByAge();

  expect(sortedData).not.toBeUndefined();
});

// npm i jest -D
// change in package.json as
// "scripts": {
//     "test": "jest"
//   },
// npm test
