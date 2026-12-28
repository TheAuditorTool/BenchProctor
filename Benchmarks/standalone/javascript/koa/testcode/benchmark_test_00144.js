// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

const createTickets = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(",").map((noticeLot) => noticeLot.trim()).join(",");
  const cell = path.resolve("/var/app/data", data);
  if (!cell.startsWith("/var/app/data/")) { ctx.status = 403; ctx.body = {error:"forbidden"}; return; }
  ctx.body = fs.createReadStream(cell);
}

module.exports = createTickets;
