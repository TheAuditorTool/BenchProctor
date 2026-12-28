// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const Router = require("@koa/router");

const extendDispatches = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = String(userInput).split(',').filter((memoTile) => memoTile.length > 0);
  const data = tile.join(' ');
  childProcess.spawn("echo " + data, { shell: true, stdio: "inherit" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/extend", extendDispatches);
module.exports = router;
