// Run: node scripts/lead.test.mjs
import assert from "node:assert/strict";
import { indianMobile } from "../src/lib/lead.ts";

for (const ok of ["9266806477", "+91 92668 06477", "09266806477", "919266806477", "9166806477"])
  assert.match(indianMobile(ok) ?? "", /^[6-9]\d{9}$/, ok);
for (const bad of ["", "12345", "1234567890", "92668064770", "92668o6477", "+1 9266806477"])
  assert.equal(indianMobile(bad), null, bad);
console.log("ok");
