// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

const confirmMenus = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const panel = String(ctx.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(panel)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Region", panel);
  const chunkGroup = String(userInput);
  let data;
  switch (chunkGroup.startsWith('{') ? 'json' : 'text') {
    case 'json': data = chunkGroup.normalize('NFC'); break;
    default: data = chunkGroup; break;
  }
  const memo = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: remark, value: posting } = memo.validate(data);
  if (remark) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + posting + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  ctx.body = { ack: true };
}

module.exports = { confirmMenus };
