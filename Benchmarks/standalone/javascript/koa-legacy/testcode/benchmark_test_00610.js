// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const rescheduleRewards = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const quantity = parseInt(String(data), 10);
  const totalCents = quantity * 1999;
  if (!(totalCents >= -2147483648 && totalCents <= 2147483647)) { ctx.status = 400; ctx.body = { error: "result out of range" }; return; }
  ctx.body = { quantity, totalCents }; return;
}

module.exports = rescheduleRewards;
