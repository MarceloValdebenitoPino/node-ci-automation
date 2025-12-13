// test/index.test.js
const { run } = require('../index');

test('La función principal debe retornar true y ejecutarse', () => {
  expect(run()).toBe(true);
});