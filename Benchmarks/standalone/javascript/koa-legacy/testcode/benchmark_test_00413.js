// SPDX-License-Identifier: Apache-2.0

const summarizeRentals = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sidParam = String(ctx.query.sid ?? "");
  if (sidParam) {
    ctx.append("Set-Cookie", "sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const item = new Map([["value", String(userInput)]]);
  const data = item.get("value") ?? "";
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  ctx.body = { ack: true };
}

module.exports = { summarizeRentals };
