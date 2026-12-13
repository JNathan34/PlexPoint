import { test } from "node:test";
import assert from "node:assert/strict";
import { effectiveAt, membershipTier, membershipNotice } from "../assets/membership-pricing.js";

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

test("notice previews the new prices then shows the change has taken effect", () => {
  const jsx = (tag, props) => ({ tag, ...props });
  const react = { jsx, jsxs: jsx };
  const prior = JSON.stringify(membershipNotice(react, before));
  assert.match(prior, /1 January 2027/);
  assert.match(prior, /£3\.50/);
  assert.match(prior, /new and existing/);
  const after = JSON.stringify(membershipNotice(react, effectiveAt));
  assert.match(after, /prices are now in effect/);
  assert.doesNotMatch(after, /Current rates apply until/);
  assert.equal(membershipNotice(react, Date.UTC(2027, 1, 1)), null);
});
