// SPDX-License-Identifier: Apache-2.0

const reviewContacts = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  const axios = require("axios");
  const summary = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(summary);
  ctx.body = { ack: true };
}

module.exports = { reviewContacts };
