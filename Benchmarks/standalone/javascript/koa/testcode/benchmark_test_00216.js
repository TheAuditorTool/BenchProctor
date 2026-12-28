// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const Router = require("@koa/router");

const restoreWarranties = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.field) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const columnSheet = parseFloat(String(data));
  childProcess.execFileSync(process.execPath, ["-e", String(columnSheet)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/warranties/restore", restoreWarranties);
module.exports = router;
