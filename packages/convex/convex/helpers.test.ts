import { describe, it, expect } from "vitest";
import { extractDomain } from "./helpers";

describe("extractDomain", () => {
  it("extracts domain from full URL", () => {
    expect(extractDomain("https://example.com/path")).toBe("example.com");
  });

  it("strips www prefix", () => {
    expect(extractDomain("https://www.example.com/path")).toBe("example.com");
  });

  it("handles URLs with port", () => {
    expect(extractDomain("http://localhost:3000")).toBe("localhost");
  });

  it("handles subdomains", () => {
    expect(extractDomain("https://blog.example.com")).toBe("blog.example.com");
  });

  it("returns input for invalid URLs", () => {
    expect(extractDomain("not-a-url")).toBe("not-a-url");
  });
});
