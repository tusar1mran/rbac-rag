import { searchChunks } from "../src/lib/search.ts";
import { ROLES, LEVELS, allowedLevels } from "../src/lib/roles.ts";

const queries = ["what is the salary range for a senior engineer", "how many days of annual leave do I get", "how is redundancy pay calculated", "what discount can an account manager approve", "what do I do if there is a data breach"];
let failed = false;
for (const role of ROLES) {
  for (const q of queries) {
    const hits = await searchChunks(q, role, 10);
    const bad = hits.filter((h) => !allowedLevels(role).includes(h.accessLevel));
    if (bad.length) failed = true;
    console.log(`${role.padEnd(8)} | ${q.padEnd(36)} | top: ${hits[0]?.title} (${hits[0]?.similarity.toFixed(2)}) | leaks: ${bad.length}`);
  }
}
void LEVELS;
if (failed) { console.error("RBAC LEAK"); process.exit(1); }
console.log("No role saw a level above its clearance.");
