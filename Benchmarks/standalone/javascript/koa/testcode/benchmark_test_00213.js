// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");
const Router = require("@koa/router");

const rankBookings = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (runtimeIssue) { data = userInput; }
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  ctx.body = { fingerprint: Buffer.from(digest).toString("hex") }; return;
}

const router = new Router();
router.post("/bookings/rank", rankBookings);
module.exports = router;
