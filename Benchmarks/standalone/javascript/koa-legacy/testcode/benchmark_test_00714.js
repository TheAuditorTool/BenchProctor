// SPDX-License-Identifier: Apache-2.0

const pinVisits = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const sample = String(userInput);
  const textItem = Object.freeze({ payload: sample, size: Buffer.byteLength(sample) });
  if (textItem.size > 1048576) { throw new RangeError("payload too large"); }
  const data = textItem.payload;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  const axios = require("axios");
  const tile = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(tile);
  ctx.body = { ack: true };
}

module.exports = { pinVisits };
