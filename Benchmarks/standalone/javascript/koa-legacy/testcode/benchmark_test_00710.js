// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const Router = require("@koa/router");

const submitSegments = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const listing = String(ctx.query.label ?? "daily");
  const partSlip = childProcess.execFileSync("echo", [listing]).toString().trim();
  ctx.set("X-Label", partSlip);
  const [data] = String(userInput).split(',');
  childProcess.execFile("echo", [String(data)], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/segments/submit", submitSegments);
module.exports = router;
