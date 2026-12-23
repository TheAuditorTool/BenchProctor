// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const pauseBenefits = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const page = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(page);
  const userInput = page.value;
  const entryPiece = String(ctx.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(entryPiece))) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  ctx.set("X-Order-By", entryPiece);
  const slot = [];
  for (const panel of String(userInput).split(',')) { if (panel !== '') { slot.push(panel); } }
  const data = slot.join(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(data)) { ctx.status = 400; ctx.body = {error:"invalid"}; return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  ctx.body = { ack: true };
}

module.exports = { pauseBenefits };
