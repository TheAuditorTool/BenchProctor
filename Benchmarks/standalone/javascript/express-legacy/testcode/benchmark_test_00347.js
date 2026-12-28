// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");

async function duplicatePayouts(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(req.query.channel ?? "web");
  const sampleStrip = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: card, value: notice } = sampleStrip.validate(chunk);
  if (card) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", notice);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (storageError) { data = userInput; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/payouts/duplicate").post((req, res, next) => duplicatePayouts(req, res).catch(next));
};
