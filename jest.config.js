import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  // Mencari di semua folder yang mengandung .spec.ts
  testMatch: ['**/*.spec.ts'], 
  verbose: true
};

export default config;