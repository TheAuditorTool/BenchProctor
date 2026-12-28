// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const resumeChannels = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = String(userInput);
  const cardRow = Object.freeze({ payload: field, size: Buffer.byteLength(field) });
  if (cardRow.size > 1048576) { throw new RangeError("payload too large"); }
  const data = cardRow.payload;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  await fetch(String(data), { redirect: "manual" });
  ctx.body = { ack: true };
}

module.exports = { resumeChannels };
