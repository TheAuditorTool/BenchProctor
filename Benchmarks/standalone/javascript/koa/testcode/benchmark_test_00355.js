// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const joi = require("joi");

const resumeClaims = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = String(ctx.query.channel ?? "web");
  const columnUnit = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: row, value: slot } = columnUnit.validate(outline);
  if (row) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", slot);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const piece = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!piece.success) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const segmentSheet = piece.data;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + segmentSheet + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

module.exports = { resumeClaims };
