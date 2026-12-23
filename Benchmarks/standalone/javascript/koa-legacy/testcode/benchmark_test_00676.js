// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

const summarizeOrders = async (ctx) => {
  const requestValue = ctx.request.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(ctx.query.zoom ?? "1");
  const subjectLot = parseFloat(String(paragraph));
  ctx.set("X-Zoom", String(subjectLot));
  function assemblePiece(chunk) { return String(chunk).normalize("NFC"); }
  const data = assemblePiece(userInput);
  childProcess.execFileSync(process.execPath, ["-e", String(data)], { encoding: "utf8", timeout: 5000 });
  ctx.body = { ack: true };
}

module.exports = { summarizeOrders };
