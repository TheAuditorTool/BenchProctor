// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

async function estimateBatches(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sentence = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(sentence)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", sentence);
  const data = [String(userInput), ""].filter((outlineSlip) => outlineSlip.length > 0)[0] ?? "";
  const segment = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!segment.success) { res.status(400).json({error:"invalid"}); return; }
  const remarkBlock = segment.data;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + remarkBlock + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = { estimateBatches };
