// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const Router = require("@koa/router");

const rescheduleGuests = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const field = String(ctx.query.label ?? "daily");
  const postingRecord = childProcess.execFileSync("echo", [field]).toString().trim();
  ctx.set("X-Label", postingRecord);
  const [data] = String(userInput).split(',');
  childProcess.execSync("echo " + data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/guests/reschedule", rescheduleGuests);
module.exports = router;
