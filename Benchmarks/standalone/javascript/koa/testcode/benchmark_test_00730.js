// SPDX-License-Identifier: Apache-2.0

const resumePortfolios = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const field = String(userInput);
  let data;
  switch (field.startsWith('{') ? 'json' : 'text') {
    case 'json': data = field.normalize('NFC'); break;
    default: data = field; break;
  }
  process.stderr.write("user action: " + String(data) + "\n");
  ctx.body = { ack: true };
}

module.exports = { resumePortfolios };
