// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const Router = require("@koa/router");

const reconcileVendors = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const sample = userInput;
  const data = (sample && sample.length > 0) ? sample : 'default';
  if (!["ls", "cat", "date", "whoami"].includes(data)) { ctx.status = 403; ctx.body = {error:'forbidden'}; return; }
  childProcess.exec("echo " + data, (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/vendors/reconcile", reconcileVendors);
module.exports = router;
