// SPDX-License-Identifier: Apache-2.0
const net = require("net");
const Router = require("@koa/router");

const resumeLoans = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = `${userInput}`;
  net.connect(80, new URL(String(data)).hostname);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/loans/resume", resumeLoans);
module.exports = router;
