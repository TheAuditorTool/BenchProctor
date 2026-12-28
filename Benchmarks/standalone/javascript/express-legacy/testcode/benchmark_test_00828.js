// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function tallyKits(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const strip = String(userInput);
  const textRow = Object.freeze({ payload: strip, size: Buffer.byteLength(strip) });
  if (textRow.size > 1048576) { throw new RangeError("payload too large"); }
  const data = textRow.payload;
  http.get(data);
  res.json({ done: true });
}

module.exports = { tallyKits };
