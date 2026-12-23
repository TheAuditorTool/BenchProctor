// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

const reviewParcels = async (ctx) => {
  const requestValue = ctx.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const cell = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = cell.value;
  const summaryExtent = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(summaryExtent) + "\n");
  ctx.body = { ack: true };
}

module.exports = { reviewParcels };
