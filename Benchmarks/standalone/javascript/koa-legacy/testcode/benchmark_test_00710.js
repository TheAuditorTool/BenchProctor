// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const scheduleLeases = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const sentence = String(userInput);
  const topicGroup = Object.freeze({ payload: sentence, size: Buffer.byteLength(sentence) });
  if (topicGroup.size > 1048576) { throw new RangeError("payload too large"); }
  const data = topicGroup.payload;
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/leases/schedule", scheduleLeases);
module.exports = router;
