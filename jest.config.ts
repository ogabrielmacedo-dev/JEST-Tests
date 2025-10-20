import type { Config } from "jest";

const config: Config = {
	bail: true, // se 1 teste falhar ele já para
	preset: "ts-jest", // Usando o typescript com o jest
	testEnvironment: "node",
};

export default config;
