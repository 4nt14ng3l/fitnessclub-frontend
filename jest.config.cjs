module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'], // опция называется именно setupFilesAfterEnv [[7]]
  moduleNameMapper: { '\\.(css|less)$': 'identity-obj-proxy' },
  transform: { '^.+\\.[jt]sx?$': 'babel-jest' },
};