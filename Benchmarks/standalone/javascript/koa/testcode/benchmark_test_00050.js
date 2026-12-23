// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const Router = require("@koa/router");

const pricePackages = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const panel = [];
  const adaptBatch = (textPart) => { panel.push(textPart); };
  String(userInput).split("\n").forEach(adaptBatch);
  const data = panel.join("\n");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + data], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/price", pricePackages);
module.exports = router;
