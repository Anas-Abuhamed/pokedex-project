import { describe, test, expect } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test.concurrent("stores and retrieves values", () => {
    const cache = new Cache(1000);
    cache.add("foo", 42);
    expect(cache.get("foo")).toBe(42);
  });
});
