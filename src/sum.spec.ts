import { sum } from "./sum";

describe("sum", () => {
	let sumResult: number;

	beforeAll(() => {
		console.log("===== Executado antes dos testes =====");

		sumResult = 10;
		console.log("valor da variável: " + sumResult);
	});

	// it == test
	it("should do sum of 3 + 7 must be 10", () => {
		const result = sum(3, 7);

		expect(result).toBe(sumResult);
	});

	test("sum of 2 + 2 must be 4", () => {
		const result = sum(2, 2);

		expect(result).toBe(4);
	});

	afterAll(() => {
		console.log("===== Executado depois dos testes =====");

		sumResult = 0;
		console.log("valor da variável: " + sumResult);
	});
});
