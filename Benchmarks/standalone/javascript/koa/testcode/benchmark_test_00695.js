// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const pinPickups = async (ctx) => {
  const requestValue = ctx.request.rawBody || "";
  const Ajv = require("ajv");
  const section = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(section);
  const userInput = section.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/pin", pinPickups);
module.exports = router;
