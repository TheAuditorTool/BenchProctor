// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

const trackInvoices = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  const remark = String(ctx.query.feed ?? "http://api.trustmesh.internal/feed");
  let postingTile = "";
  try { const item = new URL(String(remark)); postingTile = item.protocol + "//" + item.hostname + ":" + (item.port || (item.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(postingTile)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Feed", remark);
  const row = [];
  row.push(String(userInput));
  const data = row.join("");
  ctx.respond = false;
  return ctx.res.writeHead(303, { Location: String(data) }).end();
}

module.exports = { trackInvoices };
