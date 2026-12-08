export const ROLES = ["guest", "employee", "admin"] as const;
export type Role = (typeof ROLES)[number];

export const LEVELS = ["public", "internal", "confidential"] as const;
export type AccessLevel = (typeof LEVELS)[number];

// Which access levels each role may read. Applied as a Pinecone metadata filter.
const ALLOWED: Record<Role, AccessLevel[]> = {
  guest: ["public"],
  employee: ["public", "internal"],
  admin: ["public", "internal", "confidential"],
};

export function allowedLevels(role: Role): AccessLevel[] {
  return ALLOWED[role];
}

export function isRole(v: unknown): v is Role {
  return typeof v === "string" && (ROLES as readonly string[]).includes(v);
}
