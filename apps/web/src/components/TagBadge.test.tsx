import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { TagBadge } from "./TagBadge";

describe("TagBadge", () => {
  it("renders tag name", () => {
    render(<TagBadge name="Tech" color="#3b82f6" />);
    expect(screen.getByText("Tech")).toBeInTheDocument();
  });

  it("applies color as background", () => {
    render(<TagBadge name="Tech" color="#3b82f6" />);
    const badge = screen.getByText("Tech").closest("span");
    expect(badge).toHaveStyle({ backgroundColor: "#3b82f6" });
  });

  it("shows remove button when onRemove is provided", () => {
    const onRemove = vi.fn();
    render(<TagBadge name="Tech" color="#3b82f6" onRemove={onRemove} />);
    const removeBtn = screen.getByText("×");
    fireEvent.click(removeBtn);
    expect(onRemove).toHaveBeenCalledOnce();
  });

  it("does not show remove button when onRemove is not provided", () => {
    render(<TagBadge name="Tech" color="#3b82f6" />);
    expect(screen.queryByText("×")).not.toBeInTheDocument();
  });
});
