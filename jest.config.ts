import type { Config } from "jest";

const tsJestTransform: NonNullable<Config["transform"]> = {
  "^.+\\.(ts|tsx)$": [
    "ts-jest",
    {
      tsconfig: "<rootDir>/tsconfig.json",
    },
  ],
};

const config: Config = {
  clearMocks: true,
  testPathIgnorePatterns: ["/node_modules/", "/.next/"],
  projects: [
    {
      displayName: "api",
      testEnvironment: "node",
      testMatch: ["<rootDir>/tests/api/**/*.test.ts"],
      testPathIgnorePatterns: ["/node_modules/", "/.next/"],
      moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/$1",
      },
      transform: tsJestTransform,
    },
    {
      displayName: "ui",
      testEnvironment: "jsdom",
      testMatch: ["<rootDir>/tests/ui/**/*.test.tsx"],
      setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
      testPathIgnorePatterns: ["/node_modules/", "/.next/"],
      moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/$1",
      },
      transform: tsJestTransform,
    },
  ],
};

export default config;

