// SPDX-License-Identifier: Apache-2.0

const showVisits = async (ctx) => {
  const requestValue = ctx.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const extent = String(ctx.query.device ?? "unknown");
  const slotLine = String(extent).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("device " + slotLine);
  const card = String(userInput);
  const cell = [];
  let paragraph = 0;
  while (paragraph < card.length) { cell.push(card.slice(paragraph, paragraph + 4096)); paragraph += 4096; }
  const data = cell.join('');
  const subjectColumn = parseFloat(String(data));
  console.info("user action: " + String(subjectColumn));
  ctx.body = { ack: true };
}

module.exports = { showVisits };
