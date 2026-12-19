const assert = require('assert');
const { execSync } = require('child_process');

function runTest(inputObj) {
    const inputStr = JSON.stringify(inputObj);
    const result = execSync('node index.js', {
        input: inputStr,
        encoding: 'utf8'
    });
    return JSON.parse(result);
}

console.log('Running tests...');

// Test 1: Duplicates and numeric sorting with negative numbers (-1, 0, 2, 10)
const input1 = [
    { id: 2, name: 'two-a', nested: { val: 2 } },
    { id: -1, name: 'negative-one', nested: { val: -1 } },
    { id: 2, name: 'two-b', nested: { val: 22 } },
    { id: 0, name: 'zero', nested: { val: 0 } },
    { id: 10, name: 'ten', nested: { val: 10 } },
    { id: -1, name: 'negative-one-dup' }
];

const output1 = runTest(input1);
assert.deepStrictEqual(output1, [
    { id: -1, name: 'negative-one', nested: { val: -1 } },
    { id: 0, name: 'zero', nested: { val: 0 } },
    { id: 2, name: 'two-a', nested: { val: 2 } },
    { id: 10, name: 'ten', nested: { val: 10 } }
], 'Test 1 failed: duplicates or sorting incorrect');

// Test 2: Empty array
const output2 = runTest([]);
assert.deepStrictEqual(output2, [], 'Test 2 failed: empty array');

console.log('All tests passed successfully!');
