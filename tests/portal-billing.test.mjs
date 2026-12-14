import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { adminBillingResponse, billingResponse } from "../shared/portal/billing.js";
import { adminUsersResponse } from "../shared/portal/admin.js";
import { authResponse } from "../shared/portal/auth.js";

const migrations = ["0001_portal.sql", "0002_public_content.sql", "0003_auth.sql", "0004_plex_sign_in.sql", "0005_admin_account.sql", "0006_plex_avatars.sql", "0007_vip_addons.sql", "0008_billing_coverage.sql", "0009_referrals.sql", "0010_referral_redemptions.sql"];
const password = "A very long unique passphrase";

function setup(t) {
  const sqlite = new DatabaseSync(":memory:");
  t.after(() => sqlite.close());
  for (const file of migrations) sqlite.exec(readFileSync(new URL(`../migrations/${file}`, import.meta.url), "utf8"));
  const prepare = (sql) => {
    let values = [];
    return {
      bind(...args) { values = args; return this; },
      first() { return sqlite.prepare(sql).get(...values) || null; },
      all() { return { success: true, results: sqlite.prepare(sql).all(...values) }; },
      run() { return { success: true, meta: sqlite.prepare(sql).run(...values) }; },
    };
  };
  const env = { PORTAL_DB: {
    prepare,
    batch(statements) {
      sqlite.exec("BEGIN");
      try {
        const results = statements.map((statement) => statement.all());
        sqlite.exec("COMMIT");
        return results;
      } catch (error) { sqlite.exec("ROLLBACK"); throw error; }
    },
  } };
  return { sqlite, env };
}

function authRequest(action, body, cookie) {
  return new Request(`https://portal.example.test/api/portal/auth/${action}`, {
    method: action === "session" ? "GET" : "POST",
    headers: { Origin: "https://portal.example.test", "Content-Type": "application/json", "X-PlexPoint-Request": "1", ...(cookie ? { Cookie: cookie } : {}) },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}

const cookieOf = (response) => response.headers.get("Set-Cookie").split(";")[0];
const register = async (env, email, displayName) => {
  const response = await authResponse(authRequest("register", { email, displayName, password }), env, "register");
  return { cookie: cookieOf(response), user: (await response.json()).user };
};
const getRequest = (path, cookie) => new Request(`https://portal.example.test${path}`, { headers: cookie ? { Cookie: cookie } : {} });
const postRequest = (path, cookie, body) => new Request(`https://portal.example.test${path}`, {
  method: "POST",
  headers: { Cookie: cookie, Origin: "https://portal.example.test", "Content-Type": "application/json", "X-PlexPoint-Request": "1" },
  body: JSON.stringify(body),
});

test("an admin assigns a plan, records payments and members see their own billing history", async (t) => {
  t.mock.method(Date, "now", () => Date.parse("2026-10-02T12:00:00Z"));
  const { sqlite, env } = setup(t);
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const member = await register(env, "member@example.test", "Member");

  const saved = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "save_plan", userId: member.user.id, tierId: "gold", accessStatus: "enabled",
    startsOn: "2026-07-01", nextDueOn: "2026-08-01",
  }), env);
  assert.equal(saved.status, 200);
  const savedData = await saved.json();
  assert.equal(savedData.billing.subscription.tier, "Gold Tier");
  assert.equal(savedData.billing.currentPeriod.paymentStatus, "overdue");
  assert.equal(savedData.billing.currentPeriod.outstandingMinor, 1500);
  assert.equal(savedData.billing.currentPeriod.monthsDue, 3);
  assert.equal(savedData.tiers.length, 7);
  assert.equal(savedData.availableAddons.length, 3);

  const addons = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "save_addons", userId: member.user.id,
    addons: [
      { id: "extra-movie", quantity: 2, startsOn: "2026-09-01", durationMonths: 2 },
      { id: "extra-season", quantity: 1, startsOn: "2026-09-01", durationMonths: 0 },
    ],
  }), env);
  assert.equal(addons.status, 200);
  const addonData = await addons.json();
  assert.deepEqual(addonData.billing.addons.map(({ id, quantity }) => ({ id, quantity })), [
    { id: "extra-movie", quantity: 2 }, { id: "extra-season", quantity: 1 },
  ]);
  assert.equal(addonData.billing.addons[0].durationMonths, 2);
  assert.equal(addonData.billing.addons[0].endsAt, Date.parse("2026-11-01T00:00:00Z"));
  assert.equal(addonData.billing.addons[1].endsAt, null);

  const payment = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "record_payment", userId: member.user.id, amountMinor: 500,
    receivedOn: "2026-07-15", method: "bank_transfer", reference: "BANK-001", coverageMonths: 1,
    note: "July membership",
  }), env);
  assert.equal(payment.status, 200);
  const paymentData = await payment.json();
  assert.equal(paymentData.billing.currentPeriod.paymentStatus, "overdue");
  assert.equal(paymentData.billing.currentPeriod.outstandingMinor, 1000);
  assert.equal(paymentData.billing.lastPayment.reference, "BANK-001");
  assert.equal(paymentData.billing.lastPayment.note, "July membership");
  assert.equal(paymentData.billing.lastPayment.coverageMonths, 1);

  const memberView = await billingResponse(getRequest("/api/portal/billing", member.cookie), env);
  assert.equal(memberView.status, 200);
  const memberData = await memberView.json();
  assert.equal(memberData.billing.subscription.tierId, "gold");
  assert.equal(memberData.billing.payments.length, 1);
  assert.equal(memberData.billing.payments[0].tier, "Gold Tier");
  assert.equal(memberData.billing.payments[0].amountMinor, 500);
  assert.equal(memberData.billing.addons[0].name, "Extra Movie Request");
  assert.equal(memberData.billing.addons[0].quantity, 2);
  assert.doesNotMatch(JSON.stringify(memberData), /recorded_by|actor_id|details_json|token_hash/i);

  const audit = sqlite.prepare("SELECT action FROM audit_events WHERE subject_user_id = ? ORDER BY created_at, action").all(member.user.id);
  assert.deepEqual(audit.map((row) => row.action).sort(), ["billing.addons_updated", "billing.payment_recorded", "billing.plan_updated"]);
});

test("a plan saved across several unpaid months starts with the full balance due", async (t) => {
  t.mock.method(Date, "now", () => Date.parse("2026-10-02T12:00:00Z"));
  const { sqlite, env } = setup(t);
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const member = await register(env, "three-months@example.test", "Three Months");
  const saved = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "save_plan", userId: member.user.id, tierId: "bronze", accessStatus: "enabled",
    startsOn: "2026-07-01", nextDueOn: "2026-10-01",
  }), env);
  const data = await saved.json();
  assert.equal(data.billing.currentPeriod.storedAmountDueMinor, 750);
  assert.equal(data.billing.currentPeriod.outstandingMinor, 750);
  assert.equal(data.billing.currentPeriod.monthsDue, 3);
  const listed = await adminUsersResponse(getRequest("/api/portal/admin/users", admin.cookie), env);
  const listedUser = (await listed.json()).users.find((user) => user.id === member.user.id);
  assert.equal(listedUser.billing.outstandingMinor, 750);
  assert.equal(listedUser.billing.monthsDue, 3);
  sqlite.prepare("UPDATE billing_periods SET amount_due_minor = 250 WHERE subscription_id = ?").run(data.billing.subscription.id);
  const legacy = await adminBillingResponse(getRequest(`/api/portal/admin/billing?userId=${member.user.id}`, admin.cookie), env);
  assert.equal((await legacy.json()).billing.currentPeriod.outstandingMinor, 750);
});

test("billing access is private and admin mutations are owner-only and same-origin", async (t) => {
  const { env } = setup(t);
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const first = await register(env, "first@example.test", "First");
  const second = await register(env, "second@example.test", "Second");

  assert.equal((await billingResponse(getRequest("/api/portal/billing"), env)).status, 401);
  const own = await billingResponse(getRequest(`/api/portal/billing?userId=${second.user.id}`, first.cookie), env);
  assert.deepEqual(await own.json(), { billing: { subscription: null, currentPeriod: null, payments: [], addons: [] } });

  const forbidden = await adminBillingResponse(getRequest(`/api/portal/admin/billing?userId=${second.user.id}`, first.cookie), env);
  assert.equal(forbidden.status, 403);
  const crossOrigin = new Request("https://portal.example.test/api/portal/admin/billing", {
    method: "POST", headers: { Cookie: admin.cookie, Origin: "https://evil.example", "Content-Type": "application/json", "X-PlexPoint-Request": "1" },
    body: JSON.stringify({ action: "save_plan", userId: second.user.id }),
  });
  assert.equal((await adminBillingResponse(crossOrigin, env)).status, 403);

  const managerRequest = new Request("https://portal.example.test/api/portal/admin/billing", {
    method: "POST", headers: { Cookie: admin.cookie, Origin: "https://simply-pay.plexpoint.uk", "Content-Type": "application/json", "X-PlexPoint-Request": "1", "Sec-Fetch-Site": "same-site" },
    body: JSON.stringify({ action: "save_plan", userId: second.user.id, tierId: "gold", accessStatus: "enabled", startsOn: "2026-07-01", nextDueOn: "2026-08-01" }),
  });
  const managerResponse = await adminBillingResponse(managerRequest, env);
  assert.equal(managerResponse.status, 200);
  assert.equal(managerResponse.headers.get("Access-Control-Allow-Origin"), "https://simply-pay.plexpoint.uk");
  const preflight = await adminBillingResponse(new Request("https://portal.example.test/api/portal/admin/billing", {
    method: "OPTIONS", headers: { Origin: "https://simply-pay.plexpoint.uk" },
  }), env);
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("Access-Control-Allow-Credentials"), "true");

  const pagesManagerRequest = new Request("https://portal.example.test/api/portal/admin/billing", {
    method: "POST", headers: { Cookie: admin.cookie, Origin: "https://simply-pay.pages.dev", "Content-Type": "application/json", "X-PlexPoint-Request": "1", "Sec-Fetch-Site": "cross-site" },
    body: JSON.stringify({ action: "save_plan", userId: second.user.id, tierId: "gold", accessStatus: "enabled", startsOn: "2026-07-01", nextDueOn: "2026-08-01" }),
  });
  const pagesManagerResponse = await adminBillingResponse(pagesManagerRequest, env);
  assert.equal(pagesManagerResponse.status, 200);
  assert.equal(pagesManagerResponse.headers.get("Access-Control-Allow-Origin"), "https://simply-pay.pages.dev");
});

test("one payment can catch up several months or prepay several months ahead", async (t) => {
  t.mock.method(Date, "now", () => Date.parse("2026-10-02T12:00:00Z"));
  const { env } = setup(t);
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const member = await register(env, "multi-month@example.test", "Multi Month");
  await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "save_plan", userId: member.user.id, tierId: "gold", accessStatus: "enabled",
    startsOn: "2026-07-01", nextDueOn: "2026-08-01",
  }), env);

  const caughtUp = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "record_payment", userId: member.user.id, amountMinor: 1500, coverageMonths: 3,
    receivedOn: "2026-09-01", method: "bank_transfer", reference: "CATCH-UP-3",
    note: "Caught up July to September",
  }), env);
  const caughtUpData = await caughtUp.json();
  assert.equal(caughtUpData.billing.subscription.endsAt, Date.parse("2026-10-01T00:00:00Z"));
  assert.equal(caughtUpData.billing.currentPeriod.amountDueMinor, 1500);
  assert.equal(caughtUpData.billing.currentPeriod.outstandingMinor, 0);
  assert.equal(caughtUpData.billing.lastPayment.coverageStartsAt, Date.parse("2026-07-01T00:00:00Z"));
  assert.equal(caughtUpData.billing.lastPayment.coverageEndsAt, Date.parse("2026-10-01T00:00:00Z"));

  const prepaid = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "record_payment", userId: member.user.id, amountMinor: 1500, coverageMonths: 3,
    receivedOn: "2026-09-02", method: "cash", reference: "AHEAD-3", note: "Three months ahead",
  }), env);
  const prepaidData = await prepaid.json();
  assert.equal(prepaidData.billing.subscription.endsAt, Date.parse("2027-01-01T00:00:00Z"));
  assert.equal(prepaidData.billing.currentPeriod.amountDueMinor, 3000);
  assert.equal(prepaidData.billing.currentPeriod.confirmedMinor, 3000);
  assert.equal(prepaidData.billing.currentPeriod.paymentStatus, "paid");
  assert.equal(prepaidData.billing.lastPayment.coverageStartsAt, Date.parse("2026-10-01T00:00:00Z"));
  assert.equal(prepaidData.billing.lastPayment.coverageEndsAt, Date.parse("2027-01-01T00:00:00Z"));

  const voided = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "void_payment", userId: member.user.id, paymentId: prepaidData.billing.lastPayment.id,
  }), env);
  const voidedData = await voided.json();
  assert.equal(voidedData.billing.subscription.endsAt, Date.parse("2026-10-01T00:00:00Z"));
  assert.equal(voidedData.billing.currentPeriod.amountDueMinor, 1500);
  assert.equal(voidedData.billing.currentPeriod.outstandingMinor, 0);
});

test("voiding a payment preserves its audit trail and restores the outstanding balance", async (t) => {
  t.mock.method(Date, "now", () => Date.parse("2026-10-02T12:00:00Z"));
  const { sqlite, env } = setup(t);
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const member = await register(env, "member@example.test", "Member");
  await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "save_plan", userId: member.user.id, tierId: "bronze", accessStatus: "enabled",
    startsOn: "2026-08-01", nextDueOn: "2026-09-01",
  }), env);
  const recorded = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "record_payment", userId: member.user.id, amountMinor: 250,
    receivedOn: "2026-08-02", method: "cash", reference: "", coverageMonths: 1,
  }), env);
  const paymentId = (await recorded.json()).billing.payments[0].id;
  const voided = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "void_payment", userId: member.user.id, paymentId,
  }), env);
  const data = await voided.json();
  assert.equal(data.billing.payments[0].status, "void");
  assert.equal(data.billing.currentPeriod.outstandingMinor, 500);
  assert.equal(sqlite.prepare("SELECT status FROM payments WHERE id = ?").get(paymentId).status, "void");
  assert.equal(sqlite.prepare("SELECT count(*) AS n FROM audit_events WHERE action = 'billing.payment_voided'").get().n, 1);
});

test("the admin user list includes an automatically calculated payment state", async (t) => {
  t.mock.method(Date, "now", () => Date.parse("2026-10-02T12:00:00Z"));
  const { env } = setup(t);
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const member = await register(env, "member@example.test", "Member");
  await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "save_plan", userId: member.user.id, tierId: "silver", accessStatus: "enabled",
    startsOn: "2026-07-01", nextDueOn: "2026-08-01",
  }), env);
  const response = await adminUsersResponse(getRequest("/api/portal/admin/users", admin.cookie), env);
  const listed = (await response.json()).users.find((account) => account.id === member.user.id);
  assert.equal(listed.billing.status, "overdue");
  assert.equal(listed.billing.outstandingMinor, 1050);
  assert.equal(listed.billing.monthsDue, 3);
});

test("VIP uses the normal entitlement flow without requiring a payment", async (t) => {
  const { env } = setup(t);
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const member = await register(env, "vip@example.test", "VIP Member");
  const response = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "save_plan", userId: member.user.id, tierId: "vip", accessStatus: "enabled",
    startsOn: "2026-09-01", nextDueOn: "2027-09-01",
  }), env);
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.equal(data.billing.subscription.tier, "VIP");
  assert.equal(data.billing.subscription.monthlyPriceMinor, 0);
  assert.equal(data.billing.currentPeriod.amountDueMinor, 0);
  assert.equal(data.billing.currentPeriod.paymentStatus, "paid");
  assert.equal(data.billing.payments.length, 0);
});

test("an admin can rename and safely remove a payment-manager user", async (t) => {
  const { sqlite, env } = setup(t);
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const member = await register(env, "remove@example.test", "Original name");
  const renamed = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "rename_user", userId: member.user.id, displayName: "Updated customer",
  }), env);
  assert.equal(renamed.status, 200);
  assert.equal((await renamed.json()).account.displayName, "Updated customer");
  const removed = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "remove_user", userId: member.user.id,
  }), env);
  assert.equal(removed.status, 200);
  assert.equal((await removed.json()).removedUserId, member.user.id);
  assert.equal(sqlite.prepare("SELECT account_status FROM users WHERE id = ?").get(member.user.id).account_status, "disabled");
  const ownerRemoval = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "remove_user", userId: admin.user.id,
  }), env);
  assert.equal(ownerRemoval.status, 400);
});

test("an admin can add a realistic paid £200 demo customer set once", async (t) => {
  const { sqlite, env } = setup(t);
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const response = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "create_demo_users",
  }), env);
  assert.equal(response.status, 200);
  assert.match(JSON.stringify(await response.json()), /"created":48/);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM users WHERE id LIKE 'demo-customer-%'").get().n, 48);
  assert.equal(sqlite.prepare(`SELECT SUM(t.monthly_price_minor) AS total
    FROM subscriptions s JOIN subscription_tiers t ON t.id = s.tier_id
    WHERE s.provider = 'demo_seed' AND s.access_status = 'enabled'`).get().total, 20_000);
  assert.equal(sqlite.prepare(`SELECT COUNT(*) AS n FROM payments p
    WHERE p.provider = 'demo_seed' AND p.status = 'confirmed'`).get().n, 48);
  const users = await adminUsersResponse(getRequest("/api/portal/admin/users", admin.cookie), env);
  const demos = (await users.json()).users.filter((user) => user.id.startsWith("demo-customer-"));
  assert.equal(demos.length, 48);
  assert.ok(demos.every((user) => /@(gmail|outlook|yahoo|icloud)\.com$|@proton\.me$/.test(user.email)));
  assert.ok(demos.every((user) => !user.email.includes("demo")));
  assert.ok(demos.every((user) => user.billing?.status === "paid"));
  const again = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "create_demo_users",
  }), env);
  assert.equal((await again.json()).created, 0);
  const hidden = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "set_demo_users_enabled", enabled: false,
  }), env);
  assert.equal((await hidden.json()).active, false);
  assert.equal(sqlite.prepare("SELECT COUNT(*) AS n FROM users WHERE id LIKE 'demo-customer-%' AND account_status = 'disabled'").get().n, 48);
  const shown = await adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    action: "set_demo_users_enabled", enabled: true,
  }), env);
  assert.equal((await shown.json()).active, true);
  const refreshedDemo = sqlite.prepare(`SELECT u.display_name, pi.username, s.ends_at
    FROM users u JOIN plex_identities pi ON pi.user_id = u.id
    JOIN subscriptions s ON s.user_id = u.id WHERE u.id = 'demo-customer-01'`).get();
  assert.equal(refreshedDemo.display_name, "Alex");
  assert.equal(refreshedDemo.username, "alex_1998");
  assert.equal(new Date(refreshedDemo.ends_at).getUTCDate(), 1);
});


test("a cookie-free Simply Pay manager session can list and open a customer", async (t) => {
  const { env } = setup(t);
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const member = await register(env, "manager-detail@example.test", "Managed Customer");
  const headers = { Origin: "https://simply-pay.pages.dev", "X-PlexPoint-Manager-Session": admin.cookie.split("=")[1] };
  const users = await adminUsersResponse(new Request("https://portal.example.test/api/portal/admin/users", { headers }), env);
  assert.equal(users.status, 200);
  assert.ok((await users.json()).users.some(user => user.id === member.user.id));
  const detail = await adminBillingResponse(new Request(`https://portal.example.test/api/portal/admin/billing?userId=${member.user.id}`, { headers }), env);
  assert.equal(detail.status, 200, await detail.clone().text());
  assert.equal((await detail.json()).account.id, member.user.id);
  assert.equal(detail.headers.get("Access-Control-Allow-Origin"), headers.Origin);
});

test("quick mark settles one month and restores a 31st renewal after February", async (t) => {
  const { env } = setup(t);
  t.mock.method(Date, "now", () => Date.parse("2027-03-02T12:00:00Z"));
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const member = await register(env, "month-end@example.test", "Month End");
  const request = body => adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    userId: member.user.id, ...body,
  }), env);
  const plan = await request({action:"save_plan",tierId:"gold",accessStatus:"enabled",startsOn:"2027-01-31",nextDueOn:"2027-02-28"});
  assert.equal(plan.status,200);
  const {billing} = await plan.json();
  const p = billing.currentPeriod;
  assert.equal(p.renewalDay,31);
  const first = {action:"record_payment",quickMark:true,amountMinor:p.monthlyPriceMinor,coverageMonths:1,receivedOn:"2027-03-02",method:"other",reference:'SP-'+p.id+'-'+p.startsAt};
  const wrong = await request({...first,amountMinor:first.amountMinor-1});
  assert.equal(wrong.status,409);
  const marked = await request(first);
  assert.equal(marked.status,200,await marked.clone().text());
  const initial = (await marked.json()).billing;
  assert.equal(initial.subscription.endsAt,Date.parse("2027-02-28"));
  assert.equal(initial.currentPeriod.outstandingMinor,0);
  assert.equal((await request(first)).status,409);
  const renewed = await request({...first,reference:'SP-'+p.id+'-'+initial.subscription.endsAt});
  assert.equal(renewed.status,200,await renewed.clone().text());
  const next = (await renewed.json()).billing;
  const receipt = next.payments.find(payment => payment.reference.endsWith(String(initial.subscription.endsAt)));
  assert.equal(receipt.coverageStartsAt,Date.parse("2027-02-28"));
  assert.equal(receipt.coverageEndsAt,Date.parse("2027-03-31"));
  assert.equal(next.subscription.endsAt,Date.parse("2027-03-31"));
  assert.equal(next.currentPeriod.outstandingMinor,0);
});

test("quick mark clears the oldest month without shifting the 14th or clearing later arrears", async (t) => {
  const { env } = setup(t);
  t.mock.method(Date, "now", () => Date.parse("2026-12-16T12:00:00Z"));
  const admin = await register(env, "jacobnathan1718@gmail.com", "Jacob");
  const member = await register(env, "fourteenth@example.test", "Fourteenth");
  const request = body => adminBillingResponse(postRequest("/api/portal/admin/billing", admin.cookie, {
    userId: member.user.id, ...body,
  }), env);
  const setupPlan = await request({action:"save_plan",tierId:"gold",accessStatus:"enabled",startsOn:"2026-10-14",nextDueOn:"2026-11-14"});
  const p = (await setupPlan.json()).billing.currentPeriod;
  assert.equal(p.outstandingMinor,2*p.monthlyPriceMinor);
  const pay = start => request({action:"record_payment",quickMark:true,amountMinor:p.monthlyPriceMinor,
    coverageMonths:1,receivedOn:"2026-12-16",method:"other",reference:'SP-'+p.id+'-'+Date.parse(start)});
  let result=await pay("2026-10-14");
  assert.equal(result.status,200,await result.clone().text());
  let info=(await result.json()).billing;
  assert.equal(info.currentPeriod.outstandingMinor,p.monthlyPriceMinor);
  assert.equal(info.lastPayment.coverageStartsAt,Date.parse("2026-10-14"));
  result=await pay("2026-11-14");
  assert.equal(result.status,200,await result.clone().text());
  info=(await result.json()).billing;
  assert.equal(info.currentPeriod.outstandingMinor,0);
  result=await pay("2026-12-14");
  assert.equal(result.status,200,await result.clone().text());
  info=(await result.json()).billing;
  assert.equal(info.subscription.endsAt,Date.parse("2027-01-14"));
  assert.equal(info.currentPeriod.outstandingMinor,0);
});
