// SPDX-License-Identifier: Apache-2.0

async function summarizeLots(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = String(userInput).split(',').filter((sectionLot) => sectionLot.length > 0);
  const data = remark.join(' ');
  const text = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => text[Math.floor(Math.random() * text.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { summarizeLots };
