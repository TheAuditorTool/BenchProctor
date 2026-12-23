// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const joi = require("joi");

async function finalizeSeasons(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunk = String(req.query.timezone ?? "UTC");
  const quotePart = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(chunk);
  if (!quotePart.success) { res.status(400).json({error:"invalid"}); return; }
  const quote = quotePart.data;
  res.set("X-Timezone", quote);
  const data = String(userInput).replace(/\u0000/g, "");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = { finalizeSeasons };
