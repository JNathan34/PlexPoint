// New rates start at midnight UK time on 1 January (GMT).
export const effectiveAt = Date.UTC(2027, 0, 1);
const noticeEndsAt = Date.UTC(2027, 1, 1);
const januaryPrices = Object.freeze({
  bronze: 350, silver: 450, gold: 600, diamond: 800, ruby: 1100, platinum: 1500,
});
const tierNames = Object.keys(januaryPrices);
const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency", currency: "GBP", minimumFractionDigits: 2, maximumFractionDigits: 2,
});

export function membershipTier(tier, now = Date.now()) {
  if (!tier || now < effectiveAt || !Object.hasOwn(januaryPrices, tier.id)) return tier;
  const price = januaryPrices[tier.id];
  return price === tier.price
    ? tier
    : { ...tier, price, suppressLegacyCheckout: true };
}

export function useMembershipClock(react) {
  const [now, setNow] = react.useState(Date.now);
  react.useEffect(() => {
    const sync = () => setNow(Date.now());
    const nextBoundary = now < effectiveAt ? effectiveAt : noticeEndsAt;
    const timer = now < noticeEndsAt
      ? window.setTimeout(sync, Math.min(nextBoundary - now, 2_147_483_647))
      : null;
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [now]);
  return now;
}

export function membershipNotice({ jsx, jsxs }, now) {
  if (now >= noticeEndsAt) return null;
  const upcoming = now < effectiveAt;
  return jsxs("aside", {
    className: "pp-price-update",
    "aria-labelledby": "membership-price-update",
    "data-testid": "membership-price-notice",
    children: [
      jsxs("div", {
        className: "pp-price-update__heading",
        children: [
          jsx("span", {
            className: "pp-price-update__icon", "aria-hidden": true,
            children: jsxs("svg", {
              viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
              strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round",
              children: [
                jsx("rect", { x: 3, y: 5, width: 18, height: 16, rx: 3 }),
                jsx("path", { d: "M16 3v4M8 3v4M3 10h18m-12 5h6" }),
              ],
            }),
          }),
          jsxs("div", {
            children: [
              jsx("p", { className: "pp-price-update__label", children: "Membership update" }),
              jsxs("h3", {
                id: "membership-price-update",
                children: upcoming ? ["New prices from ", jsx("time", { dateTime: "2027-01-01", children: "1 January 2027" })]
                  : "January prices are now in effect",
              }),
            ],
          }),
        ],
      }),
      jsx("p", { className: "pp-price-update__copy", children: upcoming
        ? "Current rates apply until then. The new rates are for new and existing members. Platinum and add-ons stay the same."
        : "The new rates apply to new and existing members. Platinum and add-ons stay the same.",
      }),
      upcoming && jsxs("details", {
        className: "pp-price-update__details",
        children: [
          jsxs("summary", { children: [
            jsx("span", { children: "January price list" }),
            jsx("svg", { viewBox: "0 0 16 16", "aria-hidden": true, fill: "none", stroke: "currentColor", strokeWidth: 1.5, children: jsx("path", { d: "m4 6 4 4 4-4", strokeLinecap: "round", strokeLinejoin: "round" }) }),
          ] }),
          jsx("p", { className: "pp-price-update__unit", children: "Monthly rates from 1 January" }),
          jsx("ul", {
            className: "pp-price-update__rates", role: "list",
            "aria-label": "Monthly rates from 1 January",
            children: tierNames.map((id) => jsxs("li", {
              children: [
                jsx("span", { children: id[0].toUpperCase() + id.slice(1) }),
                jsx("strong", { children: pounds.format(januaryPrices[id] / 100) }),
              ],
            }, id)),
          }),
        ],
      }),
    ],
  });
}
