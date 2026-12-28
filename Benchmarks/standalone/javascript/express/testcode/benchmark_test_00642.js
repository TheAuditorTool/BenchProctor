// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");

async function scheduleReviews(req, res) {
  const requestValue = req.body?.payload || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detailCard = String(userInput);
  const sentenceEntry = Object.freeze({ payload: detailCard, size: Buffer.byteLength(detailCard) });
  if (sentenceEntry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sentenceEntry.payload;
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = { scheduleReviews };
