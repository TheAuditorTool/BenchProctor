// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function reserveOrders(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  const content = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(content))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", content);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (clientFault) { data = userInput; }
  const phraseSlip = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: snapshot, value: portion } = phraseSlip.validate(data);
  if (snapshot) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + portion + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = { reserveOrders };
