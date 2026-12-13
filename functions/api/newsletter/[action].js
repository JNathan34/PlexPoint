import { newsletterAudienceResponse } from "../../../shared/portal/newsletter-audience.js";

export async function onRequest({ request, env, params }) {
  return newsletterAudienceResponse(request, env, params.action);
}
