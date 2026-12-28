// SPDX-License-Identifier: Apache-2.0

const submitPromotions = async (ctx) => {
  const userInput = ctx.query.id || "";
  const phrase = String(userInput);
  const itemLine = Object.freeze({ payload: phrase, size: Buffer.byteLength(phrase) });
  if (itemLine.size > 1048576) { throw new RangeError("payload too large"); }
  const data = itemLine.payload;
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  if (!/^https?:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io)/.test(_origin)) { ctx.status = 403; ctx.body = {error:"host not allowed"}; return; }
  ctx.redirect(data);
}

module.exports = { submitPromotions };
