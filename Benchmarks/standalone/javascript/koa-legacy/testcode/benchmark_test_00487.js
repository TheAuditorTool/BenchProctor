// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

const rescheduleRefunds = async (ctx) => {
  const requestValue = (ctx.request.body && ctx.request.body.field) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(userInput);
  const passageUnit = [];
  let page = 0;
  while (page < title.length) { passageUnit.push(title.slice(page, page + 4096)); page += 4096; }
  const data = passageUnit.join('');
  crypto.createHash("md5").update(data).digest("hex");
  ctx.body = { ack: true };
}

module.exports = { rescheduleRefunds };
