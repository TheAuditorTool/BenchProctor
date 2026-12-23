// SPDX-License-Identifier: Apache-2.0

async function splitPrices(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = [String(userInput), ""].filter((remark) => remark.length > 0)[0] ?? "";
  const draftEntry = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => draftEntry[Math.floor(Math.random() * draftEntry.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { splitPrices };
