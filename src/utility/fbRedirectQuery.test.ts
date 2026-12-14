import { describe, expect, it } from "vitest";
import { fbRedirectQuery } from "./fbRedirectQuery";

function sent(search: string, fbclid: string): Record<string, string> {
  const query = fbRedirectQuery(new URLSearchParams(search), fbclid);
  return Object.fromEntries(new URLSearchParams(query));
}

describe("fbRedirectQuery", () => {
  it("sends only the click id when the landing URL has no ad parameters", () => {
    expect(sent("?fbclid=click-1&utm_source=fb", "click-1")).toEqual({
      fbclid: "click-1",
    });
  });

  it("forwards the six ad parameters", () => {
    const search =
      "?fbclid=click-1&campaign_id=111&campaign_name=Installs+IN&adset_id=222" +
      "&adset_name=Men%2018-34&ad_id=333&ad_name=Video+A";
    expect(sent(search, "click-1")).toEqual({
      fbclid: "click-1",
      campaign_id: "111",
      campaign_name: "Installs IN",
      adset_id: "222",
      adset_name: "Men 18-34",
      ad_id: "333",
      ad_name: "Video A",
    });
  });

  it("leaves out blank values and macros Meta did not fill in", () => {
    const search = "?campaign_id={{campaign.id}}&adset_id=%20&ad_id=333";
    expect(sent(search, "click-1")).toEqual({ fbclid: "click-1", ad_id: "333" });
  });

  it("encodes values so they survive the request", () => {
    const query = fbRedirectQuery(
      new URLSearchParams({ ad_name: "A&B = 50% off" }),
      "click/with+chars",
    );
    expect(Object.fromEntries(new URLSearchParams(query))).toEqual({
      fbclid: "click/with+chars",
      ad_name: "A&B = 50% off",
    });
  });
});
