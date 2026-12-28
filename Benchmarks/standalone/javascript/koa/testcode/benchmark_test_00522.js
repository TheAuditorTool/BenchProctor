// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const mergeSegments = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const feedParam = String(ctx.query.feed ?? "http://api.trustmesh.internal/feed");
  let summary = "";
  try { const passageField = new URL(String(feedParam)); summary = passageField.protocol + "//" + passageField.hostname + ":" + (passageField.port || (passageField.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(summary)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.set("X-Feed", feedParam);
  const excerpt = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = excerpt.value;
  const field = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const axios = require("axios");
  const row = { method: "get", url: String(field), timeout: 5000, maxRedirects: 0 };
  await axios.request(row);
  ctx.body = { ack: true };
}

module.exports = { mergeSegments };
