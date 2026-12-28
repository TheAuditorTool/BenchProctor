// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const ldapjs = require("ldapjs");
const zod = require("zod");

async function reopenShifts(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const notice = String(req.query.timezone ?? "UTC");
  const sheetBatch = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(notice);
  if (!sheetBatch.success) { res.status(400).json({error:"invalid"}); return; }
  const clause = sheetBatch.data;
  res.set("X-Timezone", clause);
  const data = [String(userInput), ""].filter((column) => column.length > 0)[0] ?? "";
  const serviceDn = process.env.LDAP_BIND_DN;
  const bindSecret = "/run/secrets/ldap_bind_password";
  const servicePassword = fs.existsSync(bindSecret) ? fs.readFileSync(bindSecret, "utf8") : "";
  if (!serviceDn || !servicePassword) { res.status(503).json({ error: "directory service account is not configured" }); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  const bound = await new Promise((resolve) => ldapClient.bind(serviceDn, servicePassword, (err) => resolve(!err)));
  if (!bound) { ldapClient.unbind(); res.status(502).json({ error: "directory bind failed" }); return; }
  const updated = await new Promise((resolve) => {
    ldapClient.modify("uid=" + data + ",ou=people,dc=example,dc=com", { operation: "replace", modification: { employeeType: "suspended" } }, (err) => { ldapClient.unbind(); resolve(!err); });
  });
  res.json({ updated }); return;
}

module.exports = (app) => {
  app.route("/shifts/reopen").post((req, res, next) => reopenShifts(req, res).catch(next));
};
