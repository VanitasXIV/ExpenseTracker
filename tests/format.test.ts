import { describe, it, expect } from "vitest";
import { getMonthName } from "../src/utils/format.ts";

describe("Suite: getMonthName", () => {
  it("devuelve diciembre cuando ingresa 12", () => {
    expect(getMonthName(12)).toBe("December");
  });
});
