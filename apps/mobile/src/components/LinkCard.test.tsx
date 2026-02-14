import { describe, it, expect } from "vitest";

// Helper function extracted for unit testing
function getTimeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

describe("getTimeAgo", () => {
  it("returns 'just now' for recent timestamps", () => {
    expect(getTimeAgo(Date.now())).toBe("just now");
  });

  it("returns minutes ago", () => {
    const fiveMinutesAgo = Date.now() - 5 * 60 * 1000;
    expect(getTimeAgo(fiveMinutesAgo)).toBe("5m ago");
  });

  it("returns hours ago", () => {
    const threeHoursAgo = Date.now() - 3 * 60 * 60 * 1000;
    expect(getTimeAgo(threeHoursAgo)).toBe("3h ago");
  });

  it("returns days ago", () => {
    const twoDaysAgo = Date.now() - 2 * 24 * 60 * 60 * 1000;
    expect(getTimeAgo(twoDaysAgo)).toBe("2d ago");
  });

  it("returns months ago", () => {
    const twoMonthsAgo = Date.now() - 60 * 24 * 60 * 60 * 1000;
    expect(getTimeAgo(twoMonthsAgo)).toBe("2mo ago");
  });
});
