// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

const priceFleets = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const summary = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(summary);
  const userInput = summary.value;
  const summaryStrip = String(ctx.query.channel ?? "web");
  const snapshot = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: listing, value: extent } = snapshot.validate(summaryStrip);
  if (listing) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Channel", extent);
  const [data] = String(userInput).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = priceFleets;
