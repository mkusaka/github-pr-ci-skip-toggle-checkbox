import "@testing-library/jest-dom";
import { fakeBrowser } from "@webext-core/fake-browser";
import { afterEach, beforeEach, vi } from "vitest";

vi.stubGlobal("chrome", fakeBrowser);

// Auto-cleanup after each test
afterEach(() => {
  fakeBrowser.reset();
  document.body.innerHTML = "";
});

// Reset state before each test
beforeEach(() => {
  fakeBrowser.reset();
});
