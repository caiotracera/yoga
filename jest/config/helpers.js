module.exports = {
  testMatch: [
    '<rootDir>/packages/helpers/**/*.test.js',
    '<rootDir>/packages/helpers/**/*.test.ts',
  ],
  displayName: 'helpers',
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  rootDir: '../../',
};
