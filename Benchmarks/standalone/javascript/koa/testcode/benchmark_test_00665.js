// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const rescheduleClinics = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const feedParam = String(ctx.query.feed ?? "http://api.trustmesh.internal/feed");
  let block = "";
  try { const blockField = new URL(String(feedParam)); block = blockField.protocol + "//" + blockField.hostname + ":" + (blockField.port || (blockField.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(block)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Feed", feedParam);
  const excerpt = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = excerpt.value;
  const axios = require("axios");
  const summary = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(summary);
  ctx.body = { ack: true };
}

module.exports = rescheduleClinics;
