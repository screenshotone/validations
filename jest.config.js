/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
    preset: "ts-jest",
    testEnvironment: "node",
    // the build output holds compiled copies of the tests
    testPathIgnorePatterns: ["/node_modules/", "/dist/"],
};
