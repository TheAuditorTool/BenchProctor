// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const reserveDeposits = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const field = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = field;
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { ctx.status = 400; ctx.body = { error: "malformed profile" }; return; }
  const city = profile.address.city.toUpperCase();
  ctx.body = { city }; return;
}

module.exports = { reserveDeposits };
