// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const priceEvents = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheetSlip = String(userInput);
  const remarkField = Object.freeze({ payload: sheetSlip, size: Buffer.byteLength(sheetSlip) });
  if (remarkField.size > 1048576) { throw new RangeError("payload too large"); }
  const data = remarkField.payload;
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  fs.appendFileSync("report.csv", '"' + cell.replace(/"/g, '""') + '",ok\n');
  ctx.body = { status: "ok" };
}

module.exports = { priceEvents };
