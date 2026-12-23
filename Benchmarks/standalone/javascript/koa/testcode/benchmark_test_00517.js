// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const nodeUtil = require("util");
const joi = require("joi");
const Router = require("@koa/router");

const extendWarehouses = async (ctx) => {
  const requestValue = ctx.cookies.get("session_token") || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = String(ctx.query.zoom ?? "1");
  const topicLeaf = parseFloat(String(extent));
  ctx.set("X-Zoom", String(topicLeaf));
  const data = nodeUtil.format("%s", userInput);
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/extend", extendWarehouses);
module.exports = router;
