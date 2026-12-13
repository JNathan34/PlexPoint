import { test } from "node:test";
import assert from "node:assert/strict";
import { effectiveAt, membershipTier, membershipNotice, useMembershipClock } from "../assets/membership-pricing.js";

const before = effectiveAt - 1;
const rows = [
  ["bronze", 250, 350], ["silver", 350, 450], ["gold", 500, 600],
  ["diamond", 700, 800], ["ruby", 1000, 1100], ["platinum", 1500, 1500],
];

test("each rate changes only at the January UK boundary; Platinum is unchanged", () => {
  assert.equal(new Date(effectiveAt).toISOString(), "2027-01-01T00:00:00.000Z");
  for (const [id, price, expected] of rows) {
    const input = Object.freeze({ id, price });
    assert.equal(membershipTier(input, before), input);
    const result = membershipTier(input, effectiveAt);
    assert.equal(result.price, expected);
    assert.equal(Boolean(result.suppressLegacyCheckout), price !== expected);
    assert.equal(input.price, price);
  }
  const addon = { id: "extra-movie", price: 50 };
  assert.equal(membershipTier(addon, effectiveAt), addon);
});

test("notice previews the new prices right up to the boundary and then disappears", () => {
  const jsx = (tag, props) => ({ tag, ...props });
  const react = { jsx, jsxs: jsx };
  const prior = JSON.stringify(membershipNotice(react, before));
  assert.match(prior, /1 January 2027/);
  assert.match(prior, /£3\.50/);
  assert.match(prior, /January price list/);
  assert.match(prior, /new and existing/);
  assert.equal(membershipNotice(react, effectiveAt), null);
  assert.equal(membershipNotice(react, effectiveAt + 1), null);
  assert.equal(membershipNotice(react, Date.UTC(2027, 1, 1)), null);
});

test("a visible tab uses a live-clock timer and crosses at midnight without refreshing", (t) => {
  const observed = effectiveAt - 1100;
  let current = effectiveAt - 1000, changed, scheduled, removed, listener;
  t.mock.method(Date, "now", () => current);
  globalThis.window = {
    setTimeout(cb, ms) { scheduled = { cb, ms }; return 1; },
    clearTimeout(id) { assert.equal(id, 1); },
  };
  globalThis.document = {
    addEventListener(type, fn) { assert.equal(type, "visibilitychange"); listener = fn; },
    removeEventListener(type, fn) { assert.equal(type, "visibilitychange"); removed = fn; },
  };
  try {
    let cleanup;
    const react = {
      useState: () => [observed, value => { changed = value; }],
      useEffect(fn) { cleanup = fn(); },
    };
    assert.equal(useMembershipClock(react), observed);
    assert.equal(scheduled.ms, 1000); // not the stale 1100 ms from the render
    current = effectiveAt - 1;
    scheduled.cb(); // extra guard if a browser dispatches early
    assert.equal(scheduled.ms, 1);
    assert.equal(changed, undefined);
    current = effectiveAt;
    scheduled.cb();
    assert.equal(changed, effectiveAt);
    cleanup();
    assert.equal(removed, listener);
  } finally { delete globalThis.window; delete globalThis.document; }
});
