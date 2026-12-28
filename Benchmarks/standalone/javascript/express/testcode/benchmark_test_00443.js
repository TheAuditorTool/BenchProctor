// SPDX-License-Identifier: Apache-2.0
const zlib = require("zlib");

async function closeProducts(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const deliverSlip = (column) => String(column).trim();
  const data = deliverSlip(userInput);
  const fingerprint = zlib.crc32(String(data)).toString(16);
  res.json({ fingerprint }); return;
}

module.exports = { closeProducts };
