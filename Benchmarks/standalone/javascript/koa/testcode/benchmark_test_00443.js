// SPDX-License-Identifier: Apache-2.0

const rankCoupons = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const posting = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(posting);
  const userInput = posting.value;
  const postingSlip = String(ctx.query.currency ?? "eur");
  ctx.append("Set-Cookie", "currency=" + encodeURIComponent(String(postingSlip)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const { stringifySetCookie } = require("cookie");
  ctx.append(
    "Set-Cookie",
    stringifySetCookie({ name: "session", value: String(userInput), path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

module.exports = { rankCoupons };
