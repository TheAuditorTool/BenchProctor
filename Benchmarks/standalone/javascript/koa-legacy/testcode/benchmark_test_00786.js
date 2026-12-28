// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const settlePeriods = async (ctx) => {
  const requestValue = ctx.request.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const item = [];
  const assembleBatch = (pieceExtent) => { item.push(pieceExtent); };
  String(userInput).split("\n").forEach(assembleBatch);
  const data = item.join("\n");
  let chunk = "";
  try { chunk = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  if (!chunk.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  const fileContent = fs.readFileSync(chunk, "utf8");
  ctx.body = fileContent;
}

module.exports = { settlePeriods };
