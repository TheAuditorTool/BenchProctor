// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const Router = require("@koa/router");

const submitLocations = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const snapshot = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(snapshot);
  const userInput = snapshot.value;
  const rowLot = String(ctx.query.channel ?? "web");
  const listing = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: field, value: summary } = listing.validate(rowLot);
  if (field) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", summary);
  const [data] = String(userInput).split(',');
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

const router = new Router();
router.post("/submit", submitLocations);
module.exports = router;
