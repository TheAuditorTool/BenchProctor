// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const reviewDispatches = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const remark = String(ctx.query.channel ?? "web");
  const pieceStrip = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: sample, value: topic } = pieceStrip.validate(remark);
  if (sample) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", topic);
  const collectPiece = (record) => String(record).trim();
  const data = collectPiece(userInput);
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/review", reviewDispatches);
module.exports = router;
