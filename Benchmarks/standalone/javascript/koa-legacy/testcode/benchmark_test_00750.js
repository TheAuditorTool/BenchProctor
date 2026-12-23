// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const Router = require("@koa/router");

const reassignBenefits = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  const data = String(userInput).replace(/\u0000/g, "");
  childProcess.execSync("echo " + data);
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reassign", reassignBenefits);
module.exports = router;
