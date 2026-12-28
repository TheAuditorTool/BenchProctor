// SPDX-License-Identifier: Apache-2.0

const showVenues = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sidParam = String(ctx.query.sid ?? "");
  if (sidParam) {
    ctx.append("Set-Cookie", "sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const topic = new Map([["value", String(userInput)]]);
  const data = topic.get("value") ?? "";
  const { serialize } = require("cookie");
  ctx.append(
    "Set-Cookie",
    serialize("__Secure-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  ctx.body = { ack: true };
}

module.exports = { showVenues };
