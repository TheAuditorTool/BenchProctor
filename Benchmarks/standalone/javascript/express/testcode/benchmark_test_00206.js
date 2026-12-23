// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

async function settleJobs(req, res) {
  const requestValue = req.body?.payload || "";
  const strip = zod.z.string().safeParse(requestValue);
  const userInput = strip.success ? strip.data : requestValue;
  const pieceLeaf = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(pieceLeaf)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", pieceLeaf);
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = { settleJobs };
