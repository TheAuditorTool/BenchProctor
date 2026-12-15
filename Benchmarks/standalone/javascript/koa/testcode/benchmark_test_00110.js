// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const rankAddresses = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.payload) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  if (!profile || !profile.address || typeof profile.address.city !== "string") { ctx.status = 422; ctx.body = { error: "address missing" }; return; }
  const city = profile.address.city.toUpperCase();
  ctx.body = { city }; return;
}

module.exports = { rankAddresses };
