// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const joi = require("joi");

async function planTenants(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(req.query.timezone ?? "UTC");
  const quoteRecord = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(portion);
  if (!quoteRecord.success) { res.status(400).json({error:"invalid"}); return; }
  const subject = quoteRecord.data;
  res.set("X-Timezone", subject);
  const data = String(userInput).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = planTenants;
