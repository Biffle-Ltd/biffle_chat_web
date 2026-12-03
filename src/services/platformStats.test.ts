import { afterEach, describe, expect, it, vi } from "vitest";
import {
  fetchPlatformStats,
  formatAsOfCaption,
  formatCompactPlus,
  formatCompactRupees,
  formatIndianCount,
  formatIndianRupees,
  formatLanguageLine,
  parsePlatformStats,
} from "./platformStats";

const snapshot = {
  asOf: "2026-12-02",
  timezone: "Asia/Kolkata",
  creators: 45,
  connections: 550851,
  payouts: 3380400,
  users: 887861,
};

describe("parsePlatformStats", () => {
  it("reads a complete snapshot and ignores timezone", () => {
    expect(parsePlatformStats(snapshot)).toEqual({
      asOf: "2026-12-02",
      creators: 45,
      connections: 550851,
      payouts: 3380400,
      users: 887861,
      activeCreators: null,
      activeLanguageCount: null,
      activeLanguages: [],
    });
  });

  it("reads active creators and the languages they speak", () => {
    expect(
      parsePlatformStats({
        ...snapshot,
        activeCreators: 15,
        activeLanguageCount: 2,
        activeLanguages: [
          { code: "hi", name: "Hindi" },
          { code: "en", name: " English " },
          { code: "en", name: "English" },
          { code: "", name: "Blank" },
          "Tamil",
        ],
      })
    ).toMatchObject({
      activeCreators: 15,
      activeLanguageCount: 2,
      activeLanguages: [
        { code: "hi", name: "Hindi" },
        { code: "en", name: "English" },
      ],
    });
  });

  it("keeps the card when the newer fields are null", () => {
    expect(
      parsePlatformStats({
        ...snapshot,
        activeCreators: null,
        activeLanguageCount: null,
        activeLanguages: null,
      })
    ).toMatchObject({
      creators: 45,
      activeCreators: null,
      activeLanguageCount: null,
      activeLanguages: [],
    });
  });

  it("treats zero as a real total", () => {
    expect(
      parsePlatformStats({
        ...snapshot,
        creators: 0,
        connections: 0,
        payouts: 0,
        users: 0,
      })
    ).toMatchObject({
      creators: 0,
      connections: 0,
      payouts: 0,
      users: 0,
    });
  });

  it.each([
    ["asOf is null", { ...snapshot, asOf: null }],
    ["a total is null", { ...snapshot, users: null }],
    ["a total is not an integer", { ...snapshot, payouts: 33.5 }],
    ["a total is a numeric string", { ...snapshot, creators: "45" }],
    ["a total is too large to format", { ...snapshot, users: 1e21 }],
    ["a total is NaN", { ...snapshot, connections: Number.NaN }],
    ["asOf is not a calendar date", { ...snapshot, asOf: "2026-02-31" }],
    ["the body is an error envelope", { detail: "Stats are unavailable." }],
    ["the body is an array", []],
    ["the body is empty", {}],
  ])("rejects the card when %s", (_label, body) => {
    expect(parsePlatformStats(body)).toBeNull();
  });
});

describe("formatting", () => {
  it("groups counts the Indian way", () => {
    expect(formatIndianCount(45)).toBe("45");
    expect(formatIndianCount(1000)).toBe("1,000");
    expect(formatIndianCount(10000)).toBe("10,000");
    expect(formatIndianCount(100000)).toBe("1,00,000");
    expect(formatIndianCount(550851)).toBe("5,50,851");
    expect(formatIndianCount(887861)).toBe("8,87,861");
    expect(formatIndianCount(10000000)).toBe("1,00,00,000");
    expect(formatIndianCount(0)).toBe("0");
    expect(formatIndianCount(-550851)).toBe("-5,50,851");
  });

  it("does not print scientific notation for an unsafe integer", () => {
    expect(formatIndianCount(1e21)).toBe("");
    expect(formatIndianCount(1e21)).not.toContain("e");
  });

  it("prefixes whole rupees", () => {
    expect(formatIndianRupees(3380400)).toBe("₹33,80,400");
    expect(formatIndianRupees(0)).toBe("₹0");
    expect(formatIndianRupees(-3380400)).toBe("-₹33,80,400");
  });

  it("shortens the live totals without rounding up", () => {
    expect(formatCompactPlus(1872)).toBe("1.8k+");
    expect(formatCompactPlus(1872, "K")).toBe("1.8K+");
    expect(formatCompactPlus(550851)).toBe("550k+");
    expect(formatCompactPlus(887861)).toBe("887k+");
    expect(formatCompactPlus(1000)).toBe("1k+");
    expect(formatCompactPlus(999)).toBe("999+");
    expect(formatCompactPlus(0)).toBe("0");
  });

  it("shortens rupees in lakhs", () => {
    expect(formatCompactRupees(3380400)).toBe("₹33.8L+");
    expect(formatCompactRupees(500000)).toBe("₹5L+");
    expect(formatCompactRupees(0)).toBe("₹0");
  });

  it("writes a quiet language line and stays silent when there are none", () => {
    expect(
      formatLanguageLine(
        [
          { code: "hi", name: "Hindi" },
          { code: "en", name: "English" },
        ],
        2
      )
    ).toBe("Spoken in Hindi · English");
    expect(formatLanguageLine([{ code: "hi", name: "Hindi" }], 1)).toBe(
      "Spoken in Hindi"
    );
    expect(formatLanguageLine([], 12)).toBe("Spoken in 12 languages");
    expect(
      formatLanguageLine(
        [
          { code: "hi", name: "Hindi" },
          { code: "en", name: "English" },
          { code: "ta", name: "Tamil" },
        ],
        12
      )
    ).toBe("Spoken in Hindi · English · Tamil and 9 more");
    expect(formatLanguageLine([], 0)).toBe("");
    expect(formatLanguageLine([], null)).toBe("");
  });

  it("writes the as-of caption without a timezone", () => {
    expect(formatAsOfCaption("2026-12-02")).toBe("As of 2 Dec 2026");
    expect(formatAsOfCaption("2026-12-02")).not.toContain("Kolkata");
  });
});

describe("fetchPlatformStats", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("requests the public stats path once and returns the snapshot", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => snapshot,
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(fetchPlatformStats("https://prod.biffle.ai/")).resolves.toEqual({
      asOf: "2026-12-02",
      creators: 45,
      connections: 550851,
      payouts: 3380400,
      users: 887861,
      activeCreators: null,
      activeLanguageCount: null,
      activeLanguages: [],
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://prod.biffle.ai/api/v1/biffle/stats/");
    expect(init.method).toBe("GET");
    expect(init.credentials).toBe("omit");
    expect(init.signal).toBeInstanceOf(AbortSignal);
  });

  it.each([429, 503])(
    "drops HTTP %s without reading an error body",
    async (status) => {
      const json = vi.fn();
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue({ ok: false, status, json })
      );

      await expect(fetchPlatformStats("https://prod.biffle.ai")).resolves.toBeNull();
      expect(json).not.toHaveBeenCalled();
    }
  );

  it("drops a 200 body that is not JSON", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => {
          throw new SyntaxError("Unexpected token");
        },
      })
    );

    await expect(fetchPlatformStats("https://prod.biffle.ai")).resolves.toBeNull();
  });

  it("gives up when the request never finishes", async () => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "fetch",
      vi.fn((_url: string, init: RequestInit) => {
        return new Promise((_resolve, reject) => {
          init.signal?.addEventListener("abort", () => {
            reject(new DOMException("The operation was aborted.", "AbortError"));
          });
        });
      })
    );

    const pending = fetchPlatformStats("https://prod.biffle.ai");
    await vi.advanceTimersByTimeAsync(8_000);
    await expect(pending).resolves.toBeNull();
  });

  it("stops when the caller aborts", async () => {
    const controller = new AbortController();
    vi.stubGlobal(
      "fetch",
      vi.fn((_url: string, init: RequestInit) => {
        return new Promise((_resolve, reject) => {
          init.signal?.addEventListener("abort", () => {
            reject(new DOMException("The operation was aborted.", "AbortError"));
          });
        });
      })
    );

    const pending = fetchPlatformStats("https://prod.biffle.ai", controller.signal);
    controller.abort();
    await expect(pending).resolves.toBeNull();
  });

  it("drops a 200 body that is not a complete snapshot", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ ...snapshot, connections: null }),
      })
    );

    await expect(fetchPlatformStats("https://prod.biffle.ai")).resolves.toBeNull();
  });

  it("drops a network failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    await expect(fetchPlatformStats("https://prod.biffle.ai")).resolves.toBeNull();
  });
});
