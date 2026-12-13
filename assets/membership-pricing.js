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
    className: "mb-6 rounded-2xl border border-primary/25 bg-primary/[0.06] p-4 sm:p-5 md:mb-8",
    "aria-labelledby": "membership-price-update",
    "data-testid": "membership-price-notice",
    children: [
      jsx("h3", {
        id: "membership-price-update",
        className: "text-base font-semibold text-white sm:text-xl",
        children: upcoming ? "Membership prices change on 1 January 2027" : "January membership prices are now in effect",
      }),
      jsx("p", {
        className: "mt-2 text-sm leading-6 text-muted-foreground",
        children: upcoming
          ? "The new rates apply to new and existing members from 1 January. Current rates apply until then. Platinum stays at £15/month and add-ons are unchanged."
          : "The new rates apply to new and existing members. Platinum stays at £15/month and add-ons are unchanged.",
      }),
      upcoming && jsx("ul", {
        className: "mt-2 text-sm leading-6 text-muted-foreground",
        "aria-label": "Monthly rates from 1 January",
        children: tierNames.map((id) => jsxs("li", {
          children: [id[0].toUpperCase() + id.slice(1), ": ", pounds.format(januaryPrices[id] / 100), "/month"],
        }, id)),
      }),
    ],
  });
}
