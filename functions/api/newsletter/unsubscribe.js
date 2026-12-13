import { unsubscribeResponse } from "../../../shared/portal/newsletter.js";

export async function onRequest({ request, env }) {
  return unsubscribeResponse(request, env);
}
