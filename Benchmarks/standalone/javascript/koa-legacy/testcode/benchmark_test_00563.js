// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

const restorePromotions = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const memo = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(memo)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", memo);
  const slotCard = String(userInput);
  let data;
  switch (slotCard.startsWith('{') ? 'json' : 'text') {
    case 'json': data = slotCard.normalize('NFC'); break;
    default: data = slotCard; break;
  }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

module.exports = { restorePromotions };
