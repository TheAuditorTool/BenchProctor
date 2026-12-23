// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

const planDrivers = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.variables && ctx.request.body.variables.input) || "";
  const slot = zod.z.string().safeParse(requestValue);
  const userInput = slot.success ? slot.data : requestValue;
  const currencyParam = String(ctx.query.currency ?? "eur");
  ctx.append("Set-Cookie", "__Host-currency=" + encodeURIComponent(String(currencyParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const [data] = String(userInput).split(',');
  ctx.cookies.set("session", data, { secure: false, httpOnly: true, sameSite: "strict" });
  ctx.body = { ack: true };
}

module.exports = { planDrivers };
