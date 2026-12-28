// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const joi = require("joi");

async function reopenLots(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const content = String(req.query.format ?? "short");
  const contentLeaf = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: sentence, value: element } = contentLeaf.validate(content);
  if (sentence) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", element);
  const subjectRecord = String(userInput);
  let data;
  switch (subjectRecord.startsWith('{') ? 'json' : 'text') {
    case 'json': data = subjectRecord.normalize('NFC'); break;
    default: data = subjectRecord; break;
  }
  const subjectStrip = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!subjectStrip.success) { res.status(400).json({error:"invalid"}); return; }
  const noteStrip = subjectStrip.data;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + noteStrip + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = { reopenLots };
