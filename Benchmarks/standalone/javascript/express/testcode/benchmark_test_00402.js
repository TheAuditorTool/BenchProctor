// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function reconcilePromotions(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const content = String(userInput);
  const blockEntry = Object.freeze({ payload: content, size: Buffer.byteLength(content) });
  if (blockEntry.size > 1048576) { throw new RangeError("payload too large"); }
  const data = blockEntry.payload;
  const chunk = String(data).slice(0, 8);
  const remarkLeaf = fs.openSync("/dev/urandom", "r");
  const paragraphColumn = Buffer.alloc(4);
  fs.readSync(remarkLeaf, paragraphColumn, 0, 4, null);
  fs.closeSync(remarkLeaf);
  const passageLine = 100000 + (paragraphColumn.readUInt32BE(0) % 900000);
  res.json({ code: passageLine, label: chunk }); return;
}

module.exports = { reconcilePromotions };
