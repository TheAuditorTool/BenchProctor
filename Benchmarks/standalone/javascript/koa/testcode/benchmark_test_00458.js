// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");

const settleCarts = async (ctx) => {
  const requestValue = ctx.request.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const rowCard = fs.openSync("/dev/urandom", "r");
  const itemPanel = Buffer.alloc(12);
  fs.readSync(rowCard, itemPanel, 0, 12, null);
  fs.closeSync(rowCard);
  const token = itemPanel.toString("base64url") + "-" + String(data).slice(0, 8);
  ctx.body = { token }; return;
}

module.exports = { settleCarts };
