// SPDX-License-Identifier: Apache-2.0

const planEvents = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(ctx.query.device ?? "unknown");
  const sentenceItem = String(extent).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + sentenceItem);
  const clause = String(userInput);
  const passage = [];
  let chunk = 0;
  while (chunk < clause.length) { passage.push(clause.slice(chunk, chunk + 4096)); chunk += 4096; }
  const data = passage.join('');
  console.info("user action: " + String(data));
  ctx.body = { ack: true };
}

module.exports = { planEvents };
