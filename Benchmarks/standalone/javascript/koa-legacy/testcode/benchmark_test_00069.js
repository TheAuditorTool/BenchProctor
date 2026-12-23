// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const Router = require("@koa/router");

const scheduleTimesheets = async (ctx) => {
  const userInput = ctx.request.rawBody || "";
  const card = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { card.push(token); } }
  const data = card.join(',');
  const token = crypto.randomBytes(12).toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

const router = new Router();
router.post("/schedule", scheduleTimesheets);
module.exports = router;
