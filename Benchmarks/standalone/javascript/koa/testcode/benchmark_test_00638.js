// SPDX-License-Identifier: Apache-2.0

const detailSurveys = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const page = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(page);
  const userInput = page.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

module.exports = detailSurveys;
