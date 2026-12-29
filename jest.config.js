const nextJest = require('next/jest')
 
/** @type {import('jest').Config} */
const createJestConfig = nextJest({
  dir: './',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts']
})

const config = {
  testPathIgnorePatterns: ['/node_modules/', '<rootDir>/keystone-web-common/'],
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
}
 
module.exports = createJestConfig(config)
