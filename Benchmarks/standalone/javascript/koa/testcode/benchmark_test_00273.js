// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const Router = require("@koa/router");

const finalizeShifts = async (ctx) => {
  const userInput = (ctx.request.body && ctx.request.body.item && ctx.request.body.item.value) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const page = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: pageLot, value: fragment } = page.validate(data);
  if (pageLot) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawnSync("sh", { input: "ls -l " + fragment, encoding: "utf8" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/finalize", finalizeShifts);
module.exports = router;
