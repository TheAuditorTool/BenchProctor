// SPDX-License-Identifier: Apache-2.0
const https = require("https");

const reviewTasks = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const remark = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(remark);
  const userInput = remark.value;
  const sheetPiece = String(userInput);
  const memo = [];
  let heading = 0;
  while (heading < sheetPiece.length) { memo.push(sheetPiece.slice(heading, heading + 4096)); heading += 4096; }
  const data = memo.join('');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  ctx.body = { ack: true };
}

module.exports = reviewTasks;
