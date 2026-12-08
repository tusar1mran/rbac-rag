import { timingSafeEqual } from "node:crypto";

/**
 * Guards the document management API. There is no user login yet, so:
 *  - if ADMIN_TOKEN is set, requests must send it in the x-admin-token header;
 *  - if it is not set, only non-production runs are allowed;
 *  - otherwise the request is refused.
 */
export function adminDenied(req: Request): Response | null {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) {
    if (process.env.NODE_ENV !== "production") return null;
    return Response.json({ error: "ADMIN_TOKEN is not configured" }, { status: 403 });
  }
  const given = req.headers.get("x-admin-token") ?? "";
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return Response.json({ error: "Unauthorised" }, { status: 401 });
  }
  return null;
}

export function adminTokenRequired(): boolean {
  return !!process.env.ADMIN_TOKEN;
}
