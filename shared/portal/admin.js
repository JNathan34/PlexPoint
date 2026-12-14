import { AuthError, isAdminEmail, managerCorsHeaders, plexAvatarColumnAvailable, reply, sessionUser } from "./auth.js";
import { accruedBillingPeriod } from "./billing.js";

function adminUser(row, now) {
  const signInMethods = [];
  if (row.has_password) signInMethods.push("Email");
  if (row.plex_username) signInMethods.push("Plex");
  return {
    id: row.id,
    displayName: row.display_name,
    email: row.email,
    isAdmin: isAdminEmail(row.email),
    accountStatus: row.account_status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    signInMethods,
    ...(row.plex_username ? { plexUsername: row.plex_username } : {}),
    ...(row.referrer_code ? { referredBy: { code: row.referrer_code, displayName: row.referrer_name,
      status: row.referral_status, orderId: row.referral_order_id || null } } : {}),
    plexAvatarUrl: `/api/portal/avatar?userId=${encodeURIComponent(row.id)}`,
    ...(row.plex_avatar_url ? { plexProfileAvatarUrl: row.plex_avatar_url } : {}),
    subscription: row.tier_name ? {
      tier: row.tier_name,
      status: row.subscription_status,
      startsAt: row.starts_at,
      endsAt: row.ends_at,
      monthlyPriceMinor: Number(row.monthly_price_minor),
      currency: row.subscription_currency,
    } : null,
    billing: row.billing_period_id ? (() => {
      const period = accruedBillingPeriod({
        id: row.billing_period_id,
        status: "open",
        starts_at: row.billing_starts_at,
        ends_at: row.billing_ends_at,
        base_ends_at: row.billing_first_due_at,
        amount_due_minor: row.amount_due_minor,
        monthly_price_minor: row.billing_monthly_price_minor,
        confirmed_minor: row.confirmed_minor,
        pending_minor: row.pending_minor,
      }, now);
      const demoPayment = row.subscription_provider === "demo_seed";
      return {
        status: demoPayment ? "paid" : period.paymentStatus,
        ...(demoPayment ? { demo: true } : {}),
        nextDueAt: period.endsAt,
        amountDueMinor: period.amountDueMinor,
        outstandingMinor: demoPayment ? 0 : period.outstandingMinor,
        missedCycles: demoPayment ? 0 : period.missedCycles,
        monthsDue: demoPayment ? 1 : period.monthsDue,
        currency: row.billing_currency,
      };
    })() : null,
  };
}

export async function adminUsersResponse(request, env) {
  const cors = managerCorsHeaders(request);
  try {
    const url = new URL(request.url);
    if (url.protocol !== "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
      throw new AuthError(400, "Account access requires HTTPS.");
    }
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "GET") return reply({ message: "Method not allowed." }, 405, { Allow: "GET", ...cors });
    if (!env.PORTAL_DB) throw new AuthError(503, "Account services are not configured yet. Please try again later.");
    const current = await sessionUser(env.PORTAL_DB, request);
    if (!current) throw new AuthError(401, "Please sign in to continue.");
    if (!isAdminEmail(current.email)) throw new AuthError(403, "Administrator access is required.");

    const avatarSelect = await plexAvatarColumnAvailable(env.PORTAL_DB)
      ? "p.avatar_url AS plex_avatar_url"
      : "NULL AS plex_avatar_url";
    const result = await env.PORTAL_DB.prepare(`SELECT
      u.id, u.email, u.display_name, u.account_status, u.created_at, u.updated_at,
      CASE WHEN c.user_id IS NULL THEN 0 ELSE 1 END AS has_password,
      p.username AS plex_username, ${avatarSelect},
      referrer.display_name AS referrer_name, rc.code AS referrer_code,
      r.status AS referral_status, r.order_id AS referral_order_id,
      s.access_status AS subscription_status, s.starts_at, s.ends_at, s.provider AS subscription_provider,
      t.name AS tier_name, t.monthly_price_minor, t.currency AS subscription_currency,
      bp.id AS billing_period_id, bp.starts_at AS billing_starts_at, bp.ends_at AS billing_ends_at, bp.base_ends_at AS billing_first_due_at,
      bp.amount_due_minor, COALESCE(bp.base_amount_due_minor, bp.amount_due_minor) AS billing_monthly_price_minor,
      bp.currency AS billing_currency,
      COALESCE(pt.confirmed_minor, 0) AS confirmed_minor,
      COALESCE(pt.pending_minor, 0) AS pending_minor
      FROM users u
      LEFT JOIN password_credentials c ON c.user_id = u.id
      LEFT JOIN plex_identities p ON p.user_id = u.id
      LEFT JOIN referrals r ON r.referred_user_id = u.id
      LEFT JOIN users referrer ON referrer.id = r.referrer_user_id
      LEFT JOIN referral_codes rc ON rc.user_id = r.referrer_user_id
      LEFT JOIN subscriptions s ON s.user_id = u.id
      LEFT JOIN subscription_tiers t ON t.id = s.tier_id
      LEFT JOIN billing_periods bp ON bp.subscription_id = s.id AND bp.status = 'open'
        AND bp.starts_at = s.starts_at AND bp.ends_at = s.ends_at
      LEFT JOIN (
        SELECT billing_period_id,
          SUM(CASE WHEN status = 'confirmed' THEN amount_minor ELSE 0 END) AS confirmed_minor,
          SUM(CASE WHEN status = 'pending' THEN amount_minor ELSE 0 END) AS pending_minor
        FROM payments GROUP BY billing_period_id
      ) pt ON pt.billing_period_id = bp.id
      ORDER BY u.created_at DESC, u.email ASC`).all();
    const now = Date.now();
    const users = (result.results || []).map((row) => adminUser(row, now));
    return reply({
      users,
      summary: {
        total: users.length,
        enabled: users.filter((user) => user.accountStatus === "enabled").length,
        disabled: users.filter((user) => user.accountStatus === "disabled").length,
        subscribed: users.filter((user) => user.subscription).length,
        overdue: users.filter((user) => user.billing?.status === "overdue").length,
      },
    }, 200, cors);
  } catch (error) {
    return reply({ message: error instanceof AuthError ? error.message : "Account services are temporarily unavailable. Please try again later." },
      error instanceof AuthError ? error.status : 503, cors);
  }
}
