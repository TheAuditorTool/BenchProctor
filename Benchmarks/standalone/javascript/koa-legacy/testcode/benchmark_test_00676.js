// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const zod = require("zod");
const joi = require("joi");
const Router = require("@koa/router");

const reopenSuppliers = async (ctx) => {
  const requestValue = ctx.request.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = String(ctx.query.channel ?? "web");
  const draftLeaf = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: cellStack, value: topicPiece } = draftLeaf.validate(strip);
  if (cellStack) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", topicPiece);
  const regroupStrip = (partSlip) => String(partSlip).trim();
  const data = regroupStrip(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/suppliers/reopen", reopenSuppliers);
module.exports = router;
