// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

async function archiveTrips(req, res) {
  const requestValue = req.body.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const column = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(column))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", column);
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = { archiveTrips };
