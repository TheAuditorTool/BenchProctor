// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const publishChannels = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const caption = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(caption);
  const userInput = caption.value;
  const recordPanel = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(recordPanel))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", recordPanel);
  const fragment = [];
  for (const slot of String(userInput).split(',')) { if (slot !== '') { fragment.push(slot); } }
  const data = fragment.join(',');
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { publishChannels };
