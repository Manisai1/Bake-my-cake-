describe("services/api - fetchDesserts", () => {
  beforeEach(() => {
    jest.resetModules();
  });

  test("returns catalog data on success", async () => {
    jest.doMock("axios", () => ({
      create: () => ({ get: jest.fn().mockResolvedValue({ data: [{ id: 1, name: "Test Cake" }] }) }),
    }));
    const { fetchDesserts } = require("../services/api");
    const data = await fetchDesserts();
    expect(data).toEqual([{ id: 1, name: "Test Cake" }]);
  });

  test("throws a user-friendly message on server error response", async () => {
    jest.doMock("axios", () => ({
      create: () => ({ get: jest.fn().mockRejectedValue({ response: { status: 500 } }) }),
    }));
    const { fetchDesserts } = require("../services/api");
    await expect(fetchDesserts()).rejects.toThrow(/status 500/i);
  });

  test("throws a network error message when no response is received", async () => {
    jest.doMock("axios", () => ({
      create: () => ({ get: jest.fn().mockRejectedValue({ request: {} }) }),
    }));
    const { fetchDesserts } = require("../services/api");
    await expect(fetchDesserts()).rejects.toThrow(/network error/i);
  });

  test("throws malformed response error when data isn't an array", async () => {
    jest.doMock("axios", () => ({
      create: () => ({ get: jest.fn().mockResolvedValue({ data: { not: "an array" } }) }),
    }));
    const { fetchDesserts } = require("../services/api");
    await expect(fetchDesserts()).rejects.toThrow(/malformed/i);
  });
});
