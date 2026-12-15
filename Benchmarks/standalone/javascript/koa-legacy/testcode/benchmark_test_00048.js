// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const Router = require("@koa/router");

const reopenLoans = async (ctx) => {
  const userInput = ctx.cookies.get("session_token") || "";
  if (!/^[a-zA-Z0-9_.%]+$/.test(userInput)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  const processed = userInput;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + processed], (_err, stdout) => console.log(stdout));
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/reopen", reopenLoans);
module.exports = router;
