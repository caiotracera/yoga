module.exports = {
  testMatch: [
    '<rootDir>/packages/system/**/*.test.js',
    '<rootDir>/packages/system/**/*.test.ts',
  ],
  displayName: 'system',
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  rootDir: '../../',
};
