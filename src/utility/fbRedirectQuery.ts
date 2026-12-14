// Meta ad URL parameters, forwarded so the backend stores them on the click.
const AD_PARAM_KEYS = [
  "campaign_id",
  "campaign_name",
  "adset_id",
  "adset_name",
  "ad_id",
  "ad_name",
];

/**
 * Query string for the backend's fb_redirect call: the click id plus any ad
 * parameters on the landing URL. Blank values are left out, and so is a macro
 * Meta did not fill in, such as `{{campaign.id}}`.
 */
export function fbRedirectQuery(landing: URLSearchParams, fbclid: string): string {
  const query = new URLSearchParams({ fbclid });
  for (const key of AD_PARAM_KEYS) {
    const value = landing.get(key)?.trim();
    if (value && !value.includes("{{")) query.set(key, value);
  }
  return query.toString();
}
