// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

const updateCarts = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const extent = [];
  const adaptBatch = (cardSlip) => { extent.push(cardSlip); };
  String(userInput).split("\n").forEach(adaptBatch);
  const data = extent.join("\n");
  if (!/^[a-zA-Z0-9 _.#%\-]+/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = updateCarts;
