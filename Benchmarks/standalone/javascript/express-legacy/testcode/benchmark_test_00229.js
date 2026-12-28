// SPDX-License-Identifier: Apache-2.0

async function tallyVendors(req, res) {
  const requestValue = req.headers.origin || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = [];
  const condenseLeaf = (pieceEntry) => { listing.push(pieceEntry); };
  String(userInput).split("\n").forEach(condenseLeaf);
  const data = listing.join("\n");
  const item = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => item[Math.floor(Math.random() * item.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { tallyVendors };
