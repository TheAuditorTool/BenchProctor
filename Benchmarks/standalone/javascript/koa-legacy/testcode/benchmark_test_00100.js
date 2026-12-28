// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

const activateClaims = async (ctx) => {
  const requestValue = Buffer.from(String(ctx.request.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const chunk = String(userInput);
  const sheetSlip = Object.freeze({ payload: chunk, size: Buffer.byteLength(chunk) });
  if (sheetSlip.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sheetSlip.payload;
  fs.appendFileSync("report.csv", data + ",ok\n");
  ctx.body = { status: "ok" };
}

module.exports = { activateClaims };
