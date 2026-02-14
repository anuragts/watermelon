import { describe, it, expect, beforeEach, vi, beforeAll } from "vitest";

// Mock chrome API before importing the module
beforeAll(() => {
  vi.stubGlobal("chrome", {
    runtime: {
      onMessage: {
        addListener: vi.fn(),
      },
    },
  });
});

// Dynamic import after chrome is stubbed
let extractMetadata: () => {
  url: string;
  title: string;
  description: string;
  favicon: string;
  ogImage: string;
};

beforeAll(async () => {
  const mod = await import("./extractor");
  extractMetadata = mod.extractMetadata;
});

describe("extractMetadata", () => {
  beforeEach(() => {
    document.head.innerHTML = "";
    document.title = "";
    Object.defineProperty(window, "location", {
      value: {
        href: "https://example.com/page",
        origin: "https://example.com",
      },
      writable: true,
    });
  });

  it("extracts page URL", () => {
    const meta = extractMetadata();
    expect(meta.url).toBe("https://example.com/page");
  });

  it("extracts document title as fallback", () => {
    document.title = "Test Page";
    const meta = extractMetadata();
    expect(meta.title).toBe("Test Page");
  });

  it("prefers og:title over document.title", () => {
    document.title = "Fallback Title";
    const ogTitle = document.createElement("meta");
    ogTitle.setAttribute("property", "og:title");
    ogTitle.content = "OG Title";
    document.head.appendChild(ogTitle);

    const meta = extractMetadata();
    expect(meta.title).toBe("OG Title");
  });

  it("extracts og:description", () => {
    const ogDesc = document.createElement("meta");
    ogDesc.setAttribute("property", "og:description");
    ogDesc.content = "A test description";
    document.head.appendChild(ogDesc);

    const meta = extractMetadata();
    expect(meta.description).toBe("A test description");
  });

  it("extracts og:image", () => {
    const ogImage = document.createElement("meta");
    ogImage.setAttribute("property", "og:image");
    ogImage.content = "https://example.com/image.jpg";
    document.head.appendChild(ogImage);

    const meta = extractMetadata();
    expect(meta.ogImage).toBe("https://example.com/image.jpg");
  });

  it("returns fallback favicon", () => {
    const meta = extractMetadata();
    expect(meta.favicon).toBe("https://example.com/favicon.ico");
  });
});
