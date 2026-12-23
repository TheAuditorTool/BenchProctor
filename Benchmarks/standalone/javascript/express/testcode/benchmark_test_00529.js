// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function reassignBids(req, res) {
  const requestValue = req.body?.item?.value || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = [];
  const extendPiece = (detailGroup) => { caption.push(detailGroup); };
  String(userInput).split("\n").forEach(extendPiece);
  const data = caption.join("\n");
  const segment = crypto.getRandomValues(new Uint8Array(16));
  const memo = Buffer.from(segment);
  const token = memo.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { reassignBids };
