// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const reserveWarehouses = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-for"] || "";
  const phrase = String(userInput);
  const elementUnit = Object.freeze({ payload: phrase, size: Buffer.byteLength(phrase) });
  if (elementUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = elementUnit.payload;
  ctx.respond = false;
  ctx.res.writeHead(200, { "Set-Cookie": "__Host-sid=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true }));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/warehouses/reserve", reserveWarehouses);
module.exports = router;
