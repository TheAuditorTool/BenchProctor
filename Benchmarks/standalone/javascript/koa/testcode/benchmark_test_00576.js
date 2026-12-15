// SPDX-License-Identifier: Apache-2.0
const Router = require("@koa/router");

const updateShifts = async (ctx) => {
  const userInput = ctx.request.headers["x-forwarded-host"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  ctx.session.data = String(data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/update", updateShifts);
module.exports = router;
