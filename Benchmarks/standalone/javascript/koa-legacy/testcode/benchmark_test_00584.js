// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const joi = require("joi");
const Router = require("@koa/router");

const extendClinics = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = String(ctx.query.format ?? "short");
  const elementUnit = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: memo, value: entryTile } = elementUnit.validate(tile);
  if (memo) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Format", entryTile);
  const summaryStrip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = summaryStrip.value;
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/extend", extendClinics);
module.exports = router;
