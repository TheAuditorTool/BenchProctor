// SPDX-License-Identifier: Apache-2.0

const restoreReceipts = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const summary = String(ctx.query.expanded ?? "true");
  const draftPage = ["true", "1", "yes", "on"].includes(String(summary).toLowerCase()) ? "true" : "false";
  ctx.set("X-Expanded", draftPage);
  const record = [];
  const combineCard = (memoTile) => { record.push(memoTile); };
  String(userInput).split("\n").forEach(combineCard);
  const data = record.join("\n");
  const fragmentSheet = parseFloat(String(data));
  process.stderr.write("user action: " + String(fragmentSheet) + "\n");
  ctx.body = { ack: true };
}

module.exports = restoreReceipts;
