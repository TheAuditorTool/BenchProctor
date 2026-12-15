// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const Router = require("@koa/router");

const createGrants = async (ctx) => {
  const userInput = ctx.request.headers.referer || "";
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/create", createGrants);
module.exports = router;
